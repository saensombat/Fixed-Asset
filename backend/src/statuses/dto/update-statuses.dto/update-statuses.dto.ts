import { PartialType } from '@nestjs/mapped-types';
import { CreateStatusDto } from '../create-statuses.dto/create-statuses.dto';

export class UpdateStatusDto extends PartialType(CreateStatusDto) {}