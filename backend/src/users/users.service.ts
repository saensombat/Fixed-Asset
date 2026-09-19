import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto/create-user.dto';
import { PrismaService } from 'prisma/prisma.service';
import { tb_user } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(private readonly prisma: PrismaService) {}

    getUsers(): string {
        return 'This action returns all users';
    }

    async createUser(createUserDto: CreateUserDto): Promise<tb_user> {
        // Implementation for creating a new user

        const hashedPassword = await bcrypt.hash(createUserDto.password, 8);

        return this.prisma.tb_user.create({
            data: {
                name: createUserDto.name,
                email: createUserDto.email,
                password: hashedPassword,
                roleId: createUserDto.roleId
            },
        });
    }
}
