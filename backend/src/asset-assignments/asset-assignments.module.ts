import { Module } from '@nestjs/common';
import { AssetAssignmentsController } from './asset-assignments.controller';

@Module({
  controllers: [AssetAssignmentsController]
})
export class AssetAssignmentsModule {}
