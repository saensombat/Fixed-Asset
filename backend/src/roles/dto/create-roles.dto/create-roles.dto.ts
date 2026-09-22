import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateRolesDto {
    @IsString()
    @IsNotEmpty()
    name!: string;

    @IsOptional()
    @IsString()
    description?: string;
}

