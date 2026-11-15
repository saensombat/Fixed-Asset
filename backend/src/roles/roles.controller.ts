import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRolesDto } from './dto/create-roles.dto/create-roles.dto';
import { tb_role } from '../generated/prisma/client';
import { UpdateRolesDto } from './dto/update-roles.dto/update-roles.dto';
import { Roles } from 'src/auth/decorators';

@Controller('roles')
export class RolesController {
    constructor(private readonly rolesService: RolesService) { }

    //#region GetRole All
    @Roles('SUPER_ADMIN','ADMIN')
    @Get()
    getRoles() {

        console.log('Get Role request to /');
        return this.rolesService.getRoles();
    }
    //#endregion

    //#region Create Role
    @Roles('SUPER_ADMIN','ADMIN')
    @Post('/createRole')
    createRole(@Body() createRoleDto: CreateRolesDto): Promise<tb_role> {
        
        console.log('Post request to /Role/createRole');
        const newRole = this.rolesService.createRole(createRoleDto);

        return newRole;
    }
    //#endregion

    //#region Update|Edit Role by ID
    @Roles('SUPER_ADMIN','ADMIN')
    @Put('updateRole/:id')
    updateRole(@Param('id') id: string, @Body() updateRolesDto: UpdateRolesDto) {

        console.log('PUT request to /Role/updateRole');
        const updateRole = this.rolesService.updateRole({
            id: Number(id),
            data: updateRolesDto
        });

        return updateRole;
    }
    //#endregion

    //#region Delete Role by ID
    @Roles('SUPER_ADMIN','ADMIN')
    @Delete('deleteRole/:id')
    deleteRole(@Param('id') id: number) {

        console.log('Delete request to /Role/deleteRole');
        const deleteRole = this.rolesService.deleteRole({
            id: Number(id)
        });

        return deleteRole;

    }
    //#endregion
}
