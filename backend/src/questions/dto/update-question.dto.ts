// src/questions/dto/update-question.dto.ts
import { PartialType } from '@nestjs/swagger';
import { CreateQuestionDto } from './create-question.dto';
export class UpdateQuestionDto extends PartialType(CreateQuestionDto) {}

