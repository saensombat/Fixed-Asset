import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { tb_asset_status } from 'src/generated/prisma/client';
import { CreateAssetStatusDto } from './dto/create-asset-status.dto/create-assetstatus.dto';
import { UpdateAssetStatusDto } from './dto/update-asset-status.dto/update-assetstatus.dto';

@Injectable()
export class AssetStatusService {
    constructor(private readonly prismaService: PrismaService) { }

    async getAssetStatus(): Promise<tb_asset_status[]> {

        
        const find_Asset_Status = await this.prismaService.tb_asset_status.findMany();

        return find_Asset_Status;
    }

    async createAssetStatus(createAssetStatusDto : CreateAssetStatusDto): Promise<tb_asset_status> {

        const create_Asset_Status = await this.prismaService.tb_asset_status.create({
            data: {
                name: createAssetStatusDto.name,
                description: createAssetStatusDto.description
            }
        });

        return create_Asset_Status;
    }

    async updateAssetStatus(params: {
        id: number,
        data: UpdateAssetStatusDto
    }): Promise<tb_asset_status> {

        const update_Asset_Status = await this.prismaService.tb_asset_status.update({
            where: {
                id: params.id
            },
            data:{
                name: params.data.name,
                description: params.data.description,
            }
        });

        return update_Asset_Status;
    }

    async deleteAssetStatus(params: {
        id: number
    }): Promise<tb_asset_status> {

        const delete_Asset_Status = await this.prismaService.tb_asset_status.delete({
            where: {
                id: params.id
            }
        });

        return delete_Asset_Status;
    }
}
