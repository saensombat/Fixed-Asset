import { Module } from '@nestjs/common';
import { AssetLogsService } from './asset-logs.service';

@Module({
  providers: [AssetLogsService]
})
export class AssetLogsModule {}
