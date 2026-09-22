import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto/create-user.dto';
import { PrismaService } from 'prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { tb_user, UserStatus } from 'src/generated/prisma/client';
import { UpdateUserDto } from './dto/update-user.dto/update-user.dto';

@Injectable()
export class UsersService {
    constructor(private readonly prismaService: PrismaService) { }

    async getUsers(): Promise<tb_user[]> {

        const findUser = await this.prismaService.tb_user.findMany()

        return findUser;
    };

    async createUser(createUserDto: CreateUserDto): Promise<tb_user> {

        const hashedPassword = await bcrypt.hash(createUserDto.password, 8);
        const newUser = await this.prismaService.tb_user.create({
            data: {
                name: createUserDto.name,
                email: createUserDto.email,
                password: hashedPassword,
                roleId: createUserDto.roleId
            },
        });
        return newUser;
    };

    async updateUser(params: {
        id: number,
        data: UpdateUserDto
    }): Promise<tb_user> {

        const data_UserEdit = await this.prismaService.tb_user.update({
            where: {
                id: params.id,
            },
            data: {
                name: params.data.name,
                email: params.data.email,
                status: params.data.status,

                ...(params.data.roleId !== undefined && {
                    role: {
                        connect: {
                            id: params.data.roleId,
                        },
                    },
                }),
            },
        });

        return data_UserEdit;
    };

    async deleteUser(params: {
        id: number
    }): Promise<tb_user> {

        const deleteUser = await this.prismaService.tb_user.update({
            where: {
                id: params.id,
            },
            data: {
                status: UserStatus.INACTIVE,
            },
        });

        return deleteUser;
    }
}
