import { Controller, Get, Post, Put, Param, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto/create-user.dto';
import { tb_user } from '../generated/prisma/client';
import { UpdateUserDto } from './dto/update-user.dto/update-user.dto';

@Controller('users')
export class UsersController {

    constructor(private readonly usersService: UsersService) { }

    //#region GetUser All
    @Get()
    getUsers() {

        console.log('Get users request to /');
        return this.usersService.getUsers();
    }
    //#endregion

    //#region Create New User
    @Post('/createUser')
    createUser(@Body() createUserDto: CreateUserDto): Promise<tb_user> {

        console.log('Post request to /users/createUser');
        const newUser = this.usersService.createUser(createUserDto);

        return newUser;
    }
    //#endregion

    //#region Update|Edit User
    @Put('editUser/:id')
    editUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {

        console.log('PUT request to /users/editUser');
        const updateUser = this.usersService.updateUser({
            id: Number(id),
            data: updateUserDto
        });

        return updateUser;
    }
    //#endregion

    //#region Delete User by ID
    @Put('deleteUser/:id')
    deleteUser(@Param('id') id: number) {

        console.log('PUT request to /users/deleteUser');
        const deleteUser = this.usersService.deleteUser({
            id: Number(id)
        });

        return deleteUser;

    }
    //#endregion
}
