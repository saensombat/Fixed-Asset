import { PartialType } from '@nestjs/mapped-types';
import { CreateStatusDto } from '../create-assetstatus.dto/create-assetstatus.dto';

export class UpdateStatusDto extends PartialType(CreateStatusDto) {}