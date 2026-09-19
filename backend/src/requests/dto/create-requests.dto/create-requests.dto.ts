import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateRequestDto {
    @IsInt()
    userId!: number;

    @IsInt()
    assetId!: number;

    @IsOptional()
    @IsString()
    reason?: string;
}