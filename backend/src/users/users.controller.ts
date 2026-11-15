import { Controller, Get, Post, Put, Param, Body, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto/create-user.dto';
import { tb_user } from '../generated/prisma/client';
import { UpdateUserDto } from './dto/update-user.dto/update-user.dto';
import { Roles } from 'src/auth/decorators';
import { SafeUser } from 'src/util/users/user.type';

@Controller('users')
export class UsersController {

    constructor(private readonly usersService: UsersService) { }

    //#region GetUser All
    @Roles('SUPER_ADMIN','ADMIN')
    @Get()
    getUsers() {

        console.log('Get users request to /');
        return this.usersService.getUsers();
    }
    //#endregion

    //#region Create New User
    @Roles('SUPER_ADMIN','ADMIN')
    @Post('/createUser')
    createUser(@Body() createUserDto: CreateUserDto): Promise<SafeUser> {

        console.log('Post request to /users/createUser');
        const newUser = this.usersService.createUser(createUserDto);

        return newUser;
    }
    //#endregion

    //#region Update|Edit User
    @Roles('SUPER_ADMIN','ADMIN')
    @Put('editUser/:id')
    editUser(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {

        console.log('PUT request to /users/editUser');
        const updateUser = this.usersService.updateUser({
            id: Number(id),
            data: updateUserDto
        });

        return updateUser;
    }
    //#endregion

    //#region Delete User by ID
    @Roles('SUPER_ADMIN','ADMIN')
    @Put('deleteUser/:id')
    deleteUser(@Param('id') id: number) {

        console.log('PUT request to /users/deleteUser'
            , id
        );
        const deleteUser = this.usersService.deleteUser({
            id: Number(id)
        });

        return deleteUser;

    }
    //#endregion
}
