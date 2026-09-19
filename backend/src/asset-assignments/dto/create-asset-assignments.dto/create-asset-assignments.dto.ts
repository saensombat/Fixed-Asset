import { IsInt, IsNotEmpty } from 'class-validator';

export class CreateAssetAssignmentsDto {
    @IsInt()
    @IsNotEmpty()
    userId!: number;

    @IsInt()
    @IsNotEmpty()
    assetId!: number;
}