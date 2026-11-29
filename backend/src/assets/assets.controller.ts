import { Controller, Get, Post, Put, Body, Param } from '@nestjs/common';
import { AssetsService } from './assets.service';
import { CreateAssetDto } from './dto/create-assets.dto/create-assets.dto';
import { tb_asset } from 'src/generated/prisma/client';
import { UpdateAssetDto } from './dto/update-assets.dto/update-assets.dto';
import { CurrentUser, Roles } from 'src/auth/decorators';


@Controller('assets')
export class AssetsController {
    constructor(private readonly assetsService: AssetsService) { }

    @Roles('USER', 'ADMIN', 'SUPER_ADMIN')
    @Get()
    getAsset() {

        console.log('Get request to /assets');

        return this.assetsService.getAsset();
    }

    @Roles('ADMIN', 'SUPER_ADMIN')
    @Post('create-asset')
    createAsset( @Body() createAssetDto: CreateAssetDto, @CurrentUser() user: { id: number } ): Promise<tb_asset> {
        return this.assetsService.createAsset(createAssetDto, user.id);
    }

    @Roles('ADMIN', 'SUPER_ADMIN')
    @Put('update-asset/:id')
    updateAsset(@Param('id') id: string, @Body() updateAssetDto: UpdateAssetDto) {

        console.log('PUT request to /assets/update-asset');
        const update_Asset = this.assetsService.updateAsset({
            id: Number(id),
            data: updateAssetDto,
        });

        return update_Asset;
    }

    @Roles('ADMIN', 'SUPER_ADMIN')
    @Put('delete-asset/:id')
    deleteAsset(@Param('id') id: string) {

        console.log('PUT request to /assets/delete-asset');
        const delete_Asset = this.assetsService.deleteAsset(Number(id));
        return delete_Asset;
    }

}
