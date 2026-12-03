import { Body, Controller, DefaultValuePipe, Get, Param, ParseIntPipe, Patch, Post, Query, Req } from '@nestjs/common';
import { AssetAssignmentsService } from './asset-assignments.service';
import { CreateAssetAssignmentsDto } from './dto/create-asset-assignments.dto/create-asset-assignments.dto';
import { tb_asset_assignment } from 'src/generated/prisma/client';
import { CurrentUser, Roles } from 'src/auth/decorators';

// ต้องตรงกับ payload ที่ JWT strategy คืนจาก validate()
type AuthedRequest = { user: { id: number } };

const clampPage = (n: number) => Math.max(n, 1);
const clampLimit = (n: number) => Math.min(Math.max(n, 1), 100);

@Controller('asset-assignments')
export class AssetAssignmentsController {
    constructor(private readonly assetAssignmentsService: AssetAssignmentsService) { }

    // GET /asset-assignments?page=1&limit=20  (ADMIN ขึ้นไป)
    @Roles('SUPER_ADMIN', 'ADMIN')
    @Get()
    getAssetAssign(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
    ) {
        return this.assetAssignmentsService.findAll_Assign(
            clampPage(page),
            clampLimit(limit),
        );
    }

    // GET /asset-assignments/me  (ทุก role ที่ login แล้ว เห็นเฉพาะของตัวเอง)
    // ต้องวางไว้ก่อน route ที่มี :id เสมอ
    @Get('me')
    getMine(
        @Req() req: AuthedRequest,
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
    ) {
        return this.assetAssignmentsService.findMine(
            req.user.id,
            clampPage(page),
            clampLimit(limit),
        );
    }

    // POST /asset-assignments  (ถ้าอยากคง path เดิมให้ใช้ @Post('create'))
    @Roles('SUPER_ADMIN', 'ADMIN')
    @Post('create-asset-assign')
    createAssetAssign( @Body() dto: CreateAssetAssignmentsDto, @CurrentUser() user: { id: number }): Promise<tb_asset_assignment> {
        return this.assetAssignmentsService.createAssetAssign(dto, user.id);
    }

    // PATCH /asset-assignments/:id/return
    @Roles('SUPER_ADMIN', 'ADMIN')
    @Patch(':id/return')
    returnAsset(
        @Param('id', ParseIntPipe) id: number,
        @CurrentUser() user: { id: number },
    ): Promise<tb_asset_assignment> {
        console.log('Returning asset assignment with ID:', id, 'by user ID:', user.id); // Debug log to check the parameters
        return this.assetAssignmentsService.returnAsset(id, user.id);
    }
}