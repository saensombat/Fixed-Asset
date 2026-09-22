import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { retry } from 'rxjs';
import { tb_status } from 'src/generated/prisma/client';

@Injectable()
export class AssetStatusService {
    constructor(private readonly prismaService : PrismaService) {}

    async getAssetStatus(): Promise<tb_status[]>{
        
        const findAssetStatus = await this.prismaService.tb_status.findMany();

        return findAssetStatus;
    }
}
