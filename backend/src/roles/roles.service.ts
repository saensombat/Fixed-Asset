import { Injectable } from '@nestjs/common';
import { CreateRolesDto } from './dto/create-roles.dto/create-roles.dto';
import { PrismaService } from 'prisma/prisma.service';
import { tb_role } from 'src/generated/prisma/client';
import { UpdateRolesDto } from './dto/update-roles.dto/update-roles.dto';
import { retryWhen } from 'rxjs';


@Injectable()
export class RolesService {
    constructor(private readonly prismaService: PrismaService) { }

    async getRoles(): Promise<tb_role[]> {

        const findRole = await this.prismaService.tb_role.findMany();

        return findRole;
    };

    async createRole(createRoleDto: CreateRolesDto): Promise<tb_role> {

        const  newRole = await this.prismaService.tb_role.create({
            data: {
                name: createRoleDto.name,
                description: createRoleDto.description
            },
        });

        return newRole;
    };

    async updateRole(params: {
        id: number,
        data: UpdateRolesDto
    }): Promise<tb_role>{

        const data_RoleUpdate = await this.prismaService.tb_role.update({
            where: {
                id: params.id,
            },
            data: {
                name: params.data.name,
                description: params.data.description
            },
        });

        return data_RoleUpdate;
    };

    async deleteRole(params: {
        id: number
    }): Promise<tb_role>{
         
        const data_RoleDelete = await this.prismaService.tb_role.delete({
            where: {
                id: params.id
            },
        });

        return data_RoleDelete;
    }
}
