// src/questions/dto/create-question.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize, IsArray, IsBoolean, IsInt, IsOptional, IsString,
  IsUUID, MaxLength, Min, MinLength, ValidateNested,
} from 'class-validator';

class CreateAnswerOptionDto {
  @ApiProperty({ example: 'Miguel Hidalgo' })
  @IsString() @MinLength(1) @MaxLength(500)
  text: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  isCorrect: boolean;

  @ApiPropertyOptional({ default: 0 })
  @IsOptional() @IsInt() @Min(0)
  orderIndex?: number;
}

export class CreateQuestionDto {
  @ApiProperty({ example: '¿En qué año inició la Independencia?' })
  @IsString() @MinLength(5) @MaxLength(1000)
  text: string;

  @ApiPropertyOptional({ example: 'https://example.com/img.jpg' })
  @IsOptional() @IsString()
  imageUrl?: string;

  @ApiPropertyOptional({ example: 'La independencia inició en 1810 con el Grito de Dolores.' })
  @IsOptional() @IsString() @MaxLength(1000)
  explanation?: string;

  @ApiPropertyOptional({ default: 0 })
  @IsOptional() @IsInt() @Min(0)
  orderIndex?: number;

  @ApiPropertyOptional({ default: 10 })
  @IsOptional() @IsInt() @Min(1)
  points?: number;

  @ApiProperty()
  @IsUUID()
  quizId: string;

  @ApiPropertyOptional({ type: [CreateAnswerOptionDto] })
  @IsOptional()
  @IsArray()
  @ArrayMinSize(2, { message: 'Debe haber al menos 2 opciones' })
  @ValidateNested({ each: true })
  @Type(() => CreateAnswerOptionDto)
  options?: CreateAnswerOptionDto[];
}

