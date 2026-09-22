import { Get, Post, Put, Delete, Body, Param, Controller } from '@nestjs/common';
import { AssetStatusService } from './assetStatus.service';

@Controller('assetStatus')
export class AssetStatusController {

    constructor(private readonly assetStatusService: AssetStatusService) { }

    //#region Get Asset Status All
    @Get()
    getAssetStatus() {
        return this.assetStatusService.getAssetStatus();
    }
    //#endregion
}
