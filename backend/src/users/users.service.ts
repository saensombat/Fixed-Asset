import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto/create-user.dto';
import { PrismaService } from 'prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { Prisma, tb_user, UserStatus } from 'src/generated/prisma/client';
import { UpdateUserDto } from './dto/update-user.dto/update-user.dto';
import { SafeUser } from 'src/util/users/user.type';


@Injectable()
export class UsersService {
    constructor(private readonly prismaService: PrismaService) { }

    private handlePrismaError(e: unknown): never {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
            console.log("Error => ",e)
            if (e.code === 'P2002') throw new ConflictException('Email already exists');
            if (e.code === 'P2025') throw new NotFoundException('User not found');
        }
        throw e;
    }

    async getUsers(): Promise<SafeUser[]> {

        const findUser = await this.prismaService.tb_user.findMany({

            where: { status: UserStatus.ACTIVE },

            omit: { password: true }
        })

        return findUser;
    };

    async createUser(createUserDto: CreateUserDto): Promise<SafeUser> {

        const hashedPassword = await bcrypt.hash(createUserDto.password, 8);
        try {
            return await this.prismaService.tb_user.create({
                data: {
                    name: createUserDto.name,
                    email: createUserDto.email,
                    password: hashedPassword,
                    roleId: createUserDto.roleId,
                    status: createUserDto.status
                },
                omit: { password: true },
            });
        }
        catch (e) {
            this.handlePrismaError(e);
        }
    };

    async updateUser(params: {
        id: number,
        data: UpdateUserDto
    }): Promise<SafeUser> {
        try {
            return await this.prismaService.tb_user.update({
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
                omit: { password: true }
            });
        } catch (e) {
            this.handlePrismaError(e);
        }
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
