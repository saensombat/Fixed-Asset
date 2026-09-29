import { Module } from '@nestjs/common';
import { AssetStatusController } from './asset-status.controller';
import { AssetStatusService } from './asset-status.service';

@Module({
  controllers: [AssetStatusController],
  providers: [AssetStatusService]
})
export class StatusesModule {}
