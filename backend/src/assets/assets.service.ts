import { ConflictException, Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { Prisma, tb_asset } from 'src/generated/prisma/client';
import { CreateAssetDto } from './dto/create-assets.dto/create-assets.dto';
import { UpdateAssetDto } from './dto/update-assets.dto/update-assets.dto';

@Injectable()
export class AssetsService {
    constructor(private readonly prismaService: PrismaService) { }

    async getAsset(): Promise<tb_asset[]> {


        const findAsset = await this.prismaService.tb_asset.findMany();

        return findAsset;
    }

    async createAsset(createAssetDto: CreateAssetDto, actorId: number): Promise<tb_asset> {

        // แยกวันที่ออกมาแปลง เพราะ Prisma ไม่รับ "2024-05-01" ที่เป็นข้อความสั้นๆ
        const { purchaseDate, warrantyUntil, ...rest } = createAssetDto;

        //NOTE - เรียนรู้เกี่ยวกับ PrismaClientKnownRequestError และการจัดการข้อผิดพลาดที่เกิดขึ้นเมื่อมีการละเมิดข้อจำกัดของฐานข้อมูล เช่น การสร้าง asset ที่มี assetCode ซ้ำกัน
        try {
            return await this.prismaService.tb_asset.create({
                data: {
                    ...rest,
                    purchaseDate: purchaseDate ? new Date(purchaseDate) : undefined,
                    warrantyUntil: warrantyUntil ? new Date(warrantyUntil) : undefined,
                    createdById: actorId,   // มาจาก token ไม่ใช่จาก body
                    updatedById: actorId,
                },
            });
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {

                // P2002 = ค่าที่ต้อง unique ซ้ำ
                if (error.code === 'P2002') {
                    const detail = JSON.stringify(error.meta ?? {});
                    if (detail.includes('serialNumber')) {
                        throw new ConflictException('Serial number already exists');
                    }
                    if (detail.includes('assetCode')) {
                        throw new ConflictException('Asset code already exists');
                    }
                    throw new ConflictException('Asset code or serial number already exists');
                }

                // P2003 = foreign key ไม่มีอยู่จริง เช่น statusId ที่ไม่มีในตาราง
                if (error.code === 'P2003') {
                    throw new BadRequestException('Invalid statusId');
                }
            }

            throw error;
        }
    }

    async updateAsset(params: {
        id: number,
        data: UpdateAssetDto
    }): Promise<tb_asset> {

        console.log('Update Asset Service called with params:', params);

        const data_AssetUpdate = await this.prismaService.tb_asset.update({
            where: {
                id: params.id
            },
            data: params.data
        })

        return data_AssetUpdate;
    };

    async deleteAsset(id: number): Promise<tb_asset> {
        const retired = await this.prismaService.tb_asset_status.findUniqueOrThrow({
            where: { name: 'RETIRED' },
        });

        try {
            return await this.prismaService.tb_asset.update({
                where: { id },
                data: { statusId: retired.id },
            });
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025'
            ) {
                throw new NotFoundException('Asset not found');
            }
            throw error;
        }
    }

}
