import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { AssetStatus, tb_asset } from 'src/generated/prisma/client';
import { CreateAssetDto } from './dto/create-assets.dto/create-assets.dto';
import { UpdateAssetDto } from './dto/update-assets.dto/update-assets.dto';

@Injectable()
export class AssetsService {
    constructor(private readonly prismaService: PrismaService) { }

    async getAsset(): Promise<tb_asset[]> {


        const findAsset = await this.prismaService.tb_asset.findMany();

        return findAsset;
    }

    //TODO - ทดสอบการสร้าง Assets และทำการสร้างระบบ CRUD ให้แล้วเสร็จ
    async createAsset(createAssetDto : CreateAssetDto): Promise<tb_asset>{

        const newAsset = await this.prismaService.tb_asset.create({
            data: {
                    assetCode: createAssetDto.assetCode,
                    name: createAssetDto.name,
                    category: createAssetDto.category,
                    brand: createAssetDto.brand,
                    model: createAssetDto.model,
                    serialNumber: createAssetDto.serialNumber,
                    statusId: createAssetDto.statusId,
                    purchaseDate: createAssetDto.purchaseDate,
                    purchasePrice: createAssetDto.purchasePrice,
                    warrantyUntil: createAssetDto.warrantyUntil,
                    location: createAssetDto.location,
                    description: createAssetDto.description,
                    imageUrl: createAssetDto.imageUrl
            },
        });

        return newAsset;
    };

    async updateAsset(params: {
        id: number,
        data: UpdateAssetDto
    }): Promise<tb_asset>{
        
        const data_AssetUpdate = await this.prismaService.tb_asset.update({
            where: {
                id: params.id
            },
            data: params.data
        });

        return data_AssetUpdate;
    };

    async deleteAsset(params: {
        id: number
    }): Promise<tb_asset>{
        
        const delete_Asset = await this.prismaService.tb_asset.update({
            where: {
                id: params.id,
            },
            data: {
                statusId: 5
            },
        });

        return delete_Asset;
    }

}
