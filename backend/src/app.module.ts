import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RolesModule } from './roles/roles.module';
import { AssetsModule } from './assets/assets.module';
import { UsersController } from './users/users.controller';
import { UsersModule } from './users/users.module';
import { AssetStatusService } from './asset-status/asset-status.service';
import { StatusesModule } from './asset-status/asset-status.module';
import { RequestsController } from './requests/requests.controller';
import { RequestsModule } from './requests/requests.module';
import { AssetAssignmentsService } from './asset-assignments/asset-assignments.service';
import { AssetAssignmentsModule } from './asset-assignments/asset-assignments.module';
import { AssetLogsController } from './asset-logs/asset-logs.controller';
import { AssetLogsModule } from './asset-logs/asset-logs.module';
import { PrismaModule } from 'prisma/prisma.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [RolesModule, AssetsModule, UsersModule, StatusesModule, RequestsModule, AssetAssignmentsModule, AssetLogsModule, PrismaModule, AuthModule],
  controllers: [AppController, RequestsController, AssetLogsController],
  providers: [AppService, AssetStatusService, AssetAssignmentsService],
})
export class AppModule { }
