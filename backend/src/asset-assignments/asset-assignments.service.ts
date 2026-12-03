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
    // POST /asset-assignments
    async createAssetAssign(
        dto: CreateAssetAssignmentsDto,
        actorId: number,
    ): Promise<tb_asset_assignment> {
        try {
            // ใช้ transaction เพื่อให้ assignment, อัปเดตสถานะ asset และ log เป็น atomic
            return await this.prismaService.$transaction(async (tx) => {

                // 1. ตรวจสอบ User
                const user = await tx.tb_user.findFirst({
                    where: { id: dto.userId, status: UserStatus.ACTIVE },
                    select: { id: true },
                });
                if (!user) throw new NotFoundException('User not found or inactive');

                // 2. ตรวจสอบ Asset
                const asset = await tx.tb_asset.findUnique({
                    where: { id: dto.assetId },
                    include: { status: { select: { name: true } } },
                });
                if (!asset) throw new NotFoundException('Asset not found');

                if (BLOCKED_ASSET_STATUSES.includes(asset.status.name)) {
                    throw new ConflictException(
                        `Asset cannot be assigned (status: ${asset.status.name})`,
                    );
                }

                // 3. ดึง status ASSIGNED ครั้งเดียว
                const assignedStatus = await tx.tb_asset_status.findUniqueOrThrow({
                    where: { name: 'ASSIGNED' },
                });

                // สถานะเป็น ASSIGNED อยู่แล้ว
                if (asset.statusId === assignedStatus.id) {
                    throw new ConflictException('Asset already assigned');
                }

                // เช็กไว้เพื่อให้ error อ่านง่าย ตัวกันจริงคือ partial unique index ใน DB
                const active = await tx.tb_asset_assignment.findFirst({
                    where: { assetId: dto.assetId, returnedAt: null },
                    select: { id: true },
                });
                if (active) throw new ConflictException('Asset already assigned');

                // 4. Optimistic lock: where = สถานะที่อ่านมา, data = สถานะใหม่
                const updatedAsset = await tx.tb_asset.updateMany({
                    where: { id: dto.assetId, statusId: asset.statusId },
                    data: { statusId: assignedStatus.id },
                });
                if (updatedAsset.count === 0) {
                    throw new ConflictException(
                        'Asset status was changed by another process',
                    );
                }

                // 5. สร้าง assignment
                const assignment = await tx.tb_asset_assignment.create({
                    data: {
                        userId: dto.userId,
                        assetId: dto.assetId,
                        assignedById: actorId,
                    },
                });

                // 6. สร้าง log
                await tx.tb_asset_log.create({
                    data: {
                        assetId: dto.assetId,
                        actorId,
                        targetUserId: dto.userId,
                        action: AssetLogAction.ASSIGNED,
                    },
                });

                return assignment;
            });
        } catch (e) {
            this.rethrow(e, 'Failed to create asset assignment');
        }
    }

    // ---------- Return ----------

    // PATCH /asset-assignments/:id/return


    async returnAsset(
        id: number,
        actorId: number
    ): Promise<tb_asset_assignment> {
        try {
            return await this.prismaService.$transaction(async (tx) => {

                //!SECTION 1. ค้นหา Assignment
                const assignment = await tx.tb_asset_assignment.findUnique({
                    where: { id },
                });

                if (!assignment) {
                    throw new NotFoundException('Assignment not found');
                }

                //!SECTION 2. ตรวจสอบว่า Assignment ยังไม่ถูกคืน
                if (assignment.returnedAt !== null) {
                    throw new ConflictException('Asset already returned');
                }

                //!SECTION 3. ค้นหา Status AVAILABLE และ ASSIGNED
                const [assignedStatus, availableStatus] = await Promise.all([
                    tx.tb_asset_status.findUnique({
                        where: { name: 'ASSIGNED' },
                    }),
                    tx.tb_asset_status.findUnique({
                        where: { name: 'AVAILABLE' },
                    }),
                ]);

                if (!assignedStatus) {
                    throw new NotFoundException('ASSIGNED status not found');
                }

                if (!availableStatus) {
                    throw new NotFoundException('AVAILABLE status not found');
                }

                //!SECTION 4. ตรวจสอบและเปลี่ยนสถานะ Asset
                const updatedAsset = await tx.tb_asset.updateMany({
                    where: {
                        id: assignment.assetId,
                        statusId: assignedStatus.id,
                    },
                    data: {
                        statusId: availableStatus.id,
                    },
                });

                if (updatedAsset.count === 0) {
                    throw new ConflictException(
                        'Asset is not in ASSIGNED status'
                    );
                }

                //!SECTION 5. บันทึกเวลาคืน Assignment
                const updatedAssignment = await tx.tb_asset_assignment.updateMany({
                    where: {
                        id,
                        returnedAt: null,
                    },
                    data: {
                        returnedAt: new Date(),
                    },
                });

                if (updatedAssignment.count === 0) {
                    throw new ConflictException('Asset already returned');
                }

                //!SECTION 6. สร้าง Log การคืน Asset
                await tx.tb_asset_log.create({
                    data: {
                        assetId: assignment.assetId,
                        actorId,
                        targetUserId: assignment.userId,
                        action: AssetLogAction.RETURNED,
                    },
                });

                //!SECTION 7. คืนข้อมูล Assignment
                return await tx.tb_asset_assignment.findUniqueOrThrow({
                    where: { id },
                });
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