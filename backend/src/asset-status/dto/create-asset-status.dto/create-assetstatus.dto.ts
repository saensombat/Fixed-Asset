import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateAssetStatusDto {
    @IsString()
    @IsNotEmpty()
    name!: string;

    @IsOptional()
    @IsString()
    description?: string;
}