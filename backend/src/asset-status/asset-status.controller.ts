import { Get, Post, Put, Delete, Body, Param, Controller } from '@nestjs/common';
import { AssetStatusService } from './asset-status.service';
import { CreateAssetStatusDto } from './dto/create-asset-status.dto/create-assetstatus.dto';
import { tb_asset_status } from 'src/generated/prisma/client';
import { UpdateAssetStatusDto } from './dto/update-asset-status.dto/update-assetstatus.dto';

@Controller('asset-status')
export class AssetStatusController {

    constructor(private readonly assetStatusService: AssetStatusService) { }

    //#region Get Asset Status All
    @Get()
    getAssetStatus() {
        return this.assetStatusService.getAssetStatus();
    };
    //#endregion


    //#region Create Asset Status All
    @Post('create-status')
    createAssetStatus(@Body() createAssetStatusDto : CreateAssetStatusDto): Promise<tb_asset_status> {

        const new_Asset_Status = this.assetStatusService.createAssetStatus(createAssetStatusDto);
        return new_Asset_Status
    };
    //#endregion


    //#region Get Asset Status All
    @Put('update-status/:id')
    updateAssetStatus(@Param('id') id : string, @Body() updateAssetStatusDto : UpdateAssetStatusDto) {
        
        const update_Asset_Status = this.assetStatusService.updateAssetStatus({
            id: Number(id),
            data: updateAssetStatusDto
        });
        
        return update_Asset_Status;
    };
    //#endregion


    //#region Get Asset Status All
    @Delete('delete-status/:id')
    deleteAssetStatus(@Param('id') id : string) {

        const delete_Asset_Status = this.assetStatusService.deleteAssetStatus({
            id: Number(id)
        })
        return delete_Asset_Status;
    };
    //#endregion
}
