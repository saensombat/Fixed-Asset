import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RolesModule } from './roles/roles.module';
import { AssetsModule } from './assets/assets.module';
import { UsersModule } from './users/users.module';
import { AssetStatusService } from './asset-status/asset-status.service';
import { StatusesModule } from './asset-status/asset-status.module';
import { AssetAssignmentsService } from './asset-assignments/asset-assignments.service';
import { AssetAssignmentsModule } from './asset-assignments/asset-assignments.module';
import { PrismaModule } from 'prisma/prisma.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [RolesModule, AssetsModule, UsersModule, StatusesModule, AssetAssignmentsModule, PrismaModule, AuthModule],
  controllers: [AppController],
  providers: [AppService, AssetStatusService, AssetAssignmentsService],
})
export class AppModule { }
