import { Controller, Get, Post, Put, Body, Param } from '@nestjs/common';
import { AssetsService } from './assets.service';
import { CreateAssetDto } from './dto/create-assets.dto/create-assets.dto';
import { tb_asset } from 'src/generated/prisma/client';
import { UpdateAssetDto } from './dto/update-assets.dto/update-assets.dto';


@Controller('assets')
export class AssetsController {
    constructor(private readonly assetsService : AssetsService){}

    @Get()
    getAsset(){

        console.log('Get request to /assets');

        return this.assetsService.getAsset();
    }

    @Post('create-asset')
    createAsset(@Body() createAssetDto : CreateAssetDto): Promise<tb_asset> {

        console.log('POST request to /assets/create-asset');

        const new_Asset = this.assetsService.createAsset(createAssetDto);

        return new_Asset;
    }

    @Put('update-asset/:id')
    updateAsset(@Param('id') id : string, @Body() updateAssetDto : UpdateAssetDto){

        console.log('PUT request to /assets/update-asset');
        const update_Asset = this.assetsService.updateAsset({
            id: Number(id),
            data: updateAssetDto,
        });

        return update_Asset;
    }

    @Put('delete-asset/:id')
    deleteAsset(@Param('id') id : string, @Body() updateAssetDto : UpdateAssetDto){

        console.log('PUT request to /assets/delete-asset');
        const delete_Asset = this.assetsService.deleteAsset({
            id: Number(id),
            data: updateAssetDto,
        });

        return delete_Asset;
    }

}
