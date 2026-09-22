import { PartialType } from '@nestjs/mapped-types';
import { CreateRolesDto } from '../create-roles.dto/create-roles.dto';

export class UpdateRolesDto extends PartialType(CreateRolesDto) {
    
}