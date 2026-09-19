import { Controller, Get, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto/create-user.dto';
import { tb_user } from '@prisma/client';

@Controller('users')
export class UsersController {

    constructor(private readonly usersService: UsersService) { }

    @Get('/')
    getUsers(): string {
        return this.usersService.getUsers();
    }

    @Post('/createUser')
    async createUser( @Body() createUserDto: CreateUserDto ): Promise<tb_user> {

        const newUser = await this.usersService.createUser(createUserDto);

        return newUser;
    }
}
