import { Module } from '@nestjs/common';
import { AssetLogsService } from './asset-logs.service';
import { AssetLogsController } from './asset-logs.controller';


@Module({
    controllers: [AssetLogsController],
    providers: [AssetLogsService]
})
export class AssetLogsModule {}
