import { Module } from '@nestjs/common';
import { AssetStatusController } from './assetStatus.controller';
import { AssetStatusService } from './assetStatus.service';

@Module({
  controllers: [AssetStatusController],
  providers: [AssetStatusService]
})
export class StatusesModule {}
