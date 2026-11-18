// src/quizzes/dto/submit-quiz.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize, IsArray, IsInt, IsOptional, IsUUID, Min, ValidateNested,
} from 'class-validator';

class AnswerSubmitDto {
  @ApiProperty({ example: 'uuid-pregunta' })
  @IsUUID()
  questionId: string;

  @ApiProperty({ example: 'uuid-respuesta' })
  @IsUUID()
  answerId: string;
}

export class SubmitQuizDto {
  @ApiProperty({ type: [AnswerSubmitDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => AnswerSubmitDto)
  answers: AnswerSubmitDto[];

  @ApiPropertyOptional({ example: 180, description: 'Segundos que tardó el usuario' })
  @IsOptional()
  @IsInt()
  @Min(0)
  timeTaken?: number;
}

