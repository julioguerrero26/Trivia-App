// src/lessons/dto/create-lesson.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean, IsEnum, IsInt, IsOptional, IsString, IsUUID, IsUrl, MaxLength, Min, MinLength,
} from 'class-validator';
import { CulturalArea, DifficultyLevel } from '@prisma/client';

export class CreateLessonDto {
  @ApiProperty({ example: 'La Independencia de México' })
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  title: string;

  @ApiProperty({ example: 'El movimiento de independencia...' })
  @IsString()
  @MinLength(50)
  content: string;

  @ApiPropertyOptional({ example: 'Resumen breve de la lección' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  summary?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUrl()
  videoUrl?: string;

  @ApiProperty({ enum: CulturalArea })
  @IsEnum(CulturalArea)
  area: CulturalArea;

  @ApiPropertyOptional({ enum: DifficultyLevel, default: 'basico' })
  @IsOptional()
  @IsEnum(DifficultyLevel)
  difficulty?: DifficultyLevel;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;

  @ApiPropertyOptional({ default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  orderIndex?: number;

  @ApiProperty({ example: 'uuid-de-la-categoria' })
  @IsUUID()
  categoryId: string;
}

