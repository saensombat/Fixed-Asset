import { IsInt } from 'class-validator';

export class CreateAssetAssignmentsDto {
    @IsInt() userId!: number;
    @IsInt() assetId!: number;
}