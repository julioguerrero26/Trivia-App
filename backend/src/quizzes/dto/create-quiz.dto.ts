// src/quizzes/dto/create-quiz.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean, IsEnum, IsInt, IsOptional, IsString, IsUUID, Max, MaxLength, Min, MinLength,
} from 'class-validator';
import { CulturalArea, DifficultyLevel } from '@prisma/client';

export class CreateQuizDto {
  @ApiProperty({ example: 'Historia de la Independencia' })
  @IsString() @MinLength(3) @MaxLength(200)
  title: string;

  @ApiProperty({ example: 'Pon a prueba tus conocimientos sobre...' })
  @IsString() @MinLength(10) @MaxLength(500)
  description: string;

  @ApiProperty({ enum: CulturalArea })
  @IsEnum(CulturalArea)
  area: CulturalArea;

  @ApiPropertyOptional({ enum: DifficultyLevel, default: 'basico' })
  @IsOptional() @IsEnum(DifficultyLevel)
  difficulty?: DifficultyLevel;

  @ApiPropertyOptional({ example: 10, description: 'Tiempo límite en minutos' })
  @IsOptional() @IsInt() @Min(1) @Max(120)
  timeLimit?: number;

  @ApiPropertyOptional({ example: 60, description: 'Porcentaje mínimo para aprobar' })
  @IsOptional() @IsInt() @Min(0) @Max(100)
  passingScore?: number;

  @ApiPropertyOptional({ default: false })
  @IsOptional() @IsBoolean()
  isPublished?: boolean;

  @ApiProperty({ example: 'uuid-categoria' })
  @IsUUID()
  categoryId: string;
}

