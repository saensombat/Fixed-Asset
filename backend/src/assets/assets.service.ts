import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
<<<<<<< HEAD
import { Prisma, tb_asset } from 'src/generated/prisma/client';
=======
import { AssetStatus, tb_asset } from 'src/generated/prisma/client';
>>>>>>> 3bf4fbd00d8bc88ee58b6061c0c720144d26f847
import { CreateAssetDto } from './dto/create-assets.dto/create-assets.dto';
import { UpdateAssetDto } from './dto/update-assets.dto/update-assets.dto';

@Injectable()
export class AssetsService {
    constructor(private readonly prismaService: PrismaService) { }

    async getAsset(): Promise<tb_asset[]> {


        const findAsset = await this.prismaService.tb_asset.findMany();

        return findAsset;
    }

    async createAsset(createAssetDto: CreateAssetDto): Promise<tb_asset> {

        //NOTE - เรียนรู้เกี่ยวกับ PrismaClientKnownRequestError และการจัดการข้อผิดพลาดที่เกิดขึ้นเมื่อมีการละเมิดข้อจำกัดของฐานข้อมูล เช่น การสร้าง asset ที่มี assetCode ซ้ำกัน
        try {
            const newAsset = await this.prismaService.tb_asset.create({
                data: createAssetDto
            });

            return newAsset;
        }
        catch (error) {

            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002'
            ) {
                throw new ConflictException(
                    'Asset code already exists',
                );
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
<<<<<<< HEAD
        })
=======
        });
>>>>>>> 3bf4fbd00d8bc88ee58b6061c0c720144d26f847

        return data_AssetUpdate;
    };

    async deleteAsset(params: {
        id: number
        data: UpdateAssetDto
    }): Promise<tb_asset> {

        const delete_Asset = this.prismaService.tb_asset.update({
            where: {
                id: params.id,
            },
            data: {
                statusId: 5
            }
        })

        return delete_Asset;
    }

}
