import { ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { AssetLogAction, Prisma, tb_asset_assignment, UserStatus } from 'src/generated/prisma/client';
import { CreateAssetAssignmentsDto } from './dto/create-asset-assignments.dto/create-asset-assignments.dto';

// ต้องตรงกับ tb_asset_status.name จริง (ตัวพิมพ์เล็ก/ใหญ่ด้วย)
const BLOCKED_ASSET_STATUSES = ['REPAIR', 'LOST', 'DISPOSED'];

const assignmentInclude = {
    user: { select: { id: true, name: true, email: true } },
    assignedBy: { select: { id: true, name: true } },
    asset: { select: { id: true, assetCode: true, name: true } },
} satisfies Prisma.tb_asset_assignmentInclude;

@Injectable()
export class AssetAssignmentsService {
    private readonly logger = new Logger(AssetAssignmentsService.name);

    constructor(private readonly prismaService: PrismaService) { }

    // ---------- Read ----------

    private async paginate(
        where: Prisma.tb_asset_assignmentWhereInput,
        page: number,
        limit: number,
    ) {
        const [items, total] = await this.prismaService.$transaction([
            this.prismaService.tb_asset_assignment.findMany({
                where,
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { id: 'desc' },
                include: assignmentInclude,
            }),
            this.prismaService.tb_asset_assignment.count({ where }),
        ]);
        return { items, total, page, limit };
    }

    // GET /asset-assignments (ADMIN)
    findAll_Assign(page = 1, limit = 20) {
        return this.paginate({}, page, limit);
    }

    // GET /asset-assignments/me
    findMine(userId: number, page = 1, limit = 20) {
        return this.paginate({ userId }, page, limit);
    }

    // ---------- Create ----------

    // POST /asset-assignments
    async createAssetAssign(
        dto: CreateAssetAssignmentsDto,
        actorId: number,
    ): Promise<tb_asset_assignment> {
        try {
            //!SECTION ใช้ transaction เพื่อให้การสร้าง asset assignment และ log เป็น atomic operation
            return await this.prismaService.$transaction(async (tx) => {

                //!SECTION ค้นหา User และ Asset ก่อน เพื่อให้ error อ่านง่าย และกันการ assign asset ที่ไม่สามารถ assign ได้
                const user = await tx.tb_user.findFirst({
                    where: { id: dto.userId, status: UserStatus.ACTIVE },
                    select: { id: true },
                });

                //!SECTION ตรวจสอบว่า User มีอยู่และเป็น Active
                if (!user) throw new NotFoundException('User not found or inactive');

                //!SECTION ตรวจสอบว่า Asset มีอยู่และไม่อยู่ในสถานะที่ไม่สามารถ assign ได้
                const asset = await tx.tb_asset.findUnique({
                    where: { id: dto.assetId },
                    include: { status: { select: { name: true } } },
                });

                //!SECTION ตรวจสอบว่า Asset มีอยู่และไม่อยู่ในสถานะที่ไม่สามารถ assign ได้
                if (!asset) throw new NotFoundException('Asset not found');

                //!SECTION ตรวจสอบว่า Asset ไม่อยู่ในสถานะที่ไม่สามารถ assign ได้
                if (BLOCKED_ASSET_STATUSES.includes(asset.status.name)) {
                    throw new ConflictException(
                        `Asset cannot be assigned (status: ${asset.status.name})`,
                    );
                }

                // เช็กไว้เพื่อให้ error อ่านง่าย ตัวกันจริงคือ partial unique index ใน DB
                const active = await tx.tb_asset_assignment.findFirst({
                    where: { assetId: dto.assetId, returnedAt: null },
                    select: { id: true },
                });

                //!SECTION ตรวจสอบว่า Asset ไม่ได้ถูก assign อยู่แล้ว (returnedAt: null)
                if (active) throw new ConflictException('Asset already assigned');

                //!SECTION สร้าง Asset Assignment และ Log ใน Transaction เดียวกัน
                const assignment = await tx.tb_asset_assignment.create({
                    data: {
                        userId: dto.userId,
                        assetId: dto.assetId,
                        assignedById: actorId,
                    },
                });

                //!SECTION สร้าง Log การ assign asset
                await tx.tb_asset_log.create({
                    data: {
                        assetId: dto.assetId,
                        actorId: actorId,
                        targetUserId: dto.userId,
                        action: AssetLogAction.ASSIGNED,
                    },
                });

                //!SECTION คืนค่า assignment ที่สร้างขึ้น
                return assignment;
            });
        } catch (e) {
            //!SECTION ถ้า error เป็น KnownRequestError ของ Prisma ให้แปลงเป็น HTTP Exception ที่เหมาะสม
            this.rethrow(e, 'Failed to create asset assignment');
        }
    }

    // ---------- Return ----------

    // PATCH /asset-assignments/:id/return
    async returnAsset(id: number, actorId: number): Promise<tb_asset_assignment> {
        try {
            return await this.prismaService.$transaction(async (tx) => {
                const assignment = await tx.tb_asset_assignment.findUnique({
                    where: { id },
                });
                if (!assignment) throw new NotFoundException('Assignment not found');

                // เงื่อนไข returnedAt: null กันการคืนซ้ำและ race condition
                const result = await tx.tb_asset_assignment.updateMany({
                    where: { id, returnedAt: null },
                    data: { returnedAt: new Date() },
                });
                if (result.count === 0) {
                    throw new ConflictException('Asset already returned');
                }

                await tx.tb_asset_log.create({
                    data: {
                        assetId: assignment.assetId,
                        actorId,
                        targetUserId: assignment.userId,
                        action: AssetLogAction.RETURNED,
                    },
                });

                return tx.tb_asset_assignment.findUniqueOrThrow({ where: { id } });
            });
        } catch (e) {
            this.rethrow(e, 'Failed to return asset');
        }
    }

    // ---------- Error handling ----------

    private rethrow(e: unknown, logMessage: string): never {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
            if (e.code === 'P2002') throw new ConflictException('Asset already assigned');
            if (e.code === 'P2003') throw new NotFoundException('User or asset not found');
        }
        if (!(e instanceof NotFoundException || e instanceof ConflictException)) {
            this.logger.error(logMessage, e instanceof Error ? e.stack : String(e));
        }
        throw e;
    }
}