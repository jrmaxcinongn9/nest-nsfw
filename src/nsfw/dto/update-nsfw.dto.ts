import { PartialType } from '@nestjs/mapped-types';
import { CreateNsfwDto } from './create-nsfw.dto';

export class UpdateNsfwDto extends PartialType(CreateNsfwDto) {}
