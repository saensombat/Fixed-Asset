import { IsEmail, IsInt, IsNotEmpty, IsString, MinLength, IsEnum } from 'class-validator';
import { UserStatus } from 'src/generated/prisma/client';

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name!: string;

    @IsEmail()
    @IsNotEmpty()
    email!: string;

    @IsString()
    @MinLength(6)
    password!: string;

    @IsNotEmpty()
    @IsEnum(UserStatus)
    status!: UserStatus;

    @IsInt()
    roleId!: number;
}