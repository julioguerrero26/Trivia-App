// src/activities/dto/create-activity.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean, IsEnum, IsInt, IsOptional, IsString, IsUUID, MaxLength, Min, MinLength,
} from 'class-validator';
import { ActivityType, CulturalArea, DifficultyLevel } from '@prisma/client';

export class CreateActivityDto {
  @ApiProperty({ example: 'Identifica los platillos típicos' })
  @IsString() @MinLength(3) @MaxLength(200)
  title: string;

  @ApiProperty({ example: 'En esta actividad deberás identificar...' })
  @IsString() @MinLength(10) @MaxLength(500)
  description: string;

  @ApiProperty({ example: 'Paso 1: Lee el texto. Paso 2: Responde las preguntas.' })
  @IsString() @MinLength(10)
  instructions: string;

  @ApiPropertyOptional({ enum: ActivityType, default: 'actividad' })
  @IsOptional() @IsEnum(ActivityType)
  type?: ActivityType;

  @ApiProperty({ enum: CulturalArea })
  @IsEnum(CulturalArea)
  area: CulturalArea;

  @ApiPropertyOptional({ enum: DifficultyLevel, default: 'basico' })
  @IsOptional() @IsEnum(DifficultyLevel)
  difficulty?: DifficultyLevel;

  @ApiPropertyOptional({ default: 100 })
  @IsOptional() @IsInt() @Min(1)
  maxScore?: number;

  @ApiPropertyOptional({ default: false })
  @IsOptional() @IsBoolean()
  isPublished?: boolean;

  @ApiProperty()
  @IsUUID()
  categoryId: string;

  @ApiPropertyOptional()
  @IsOptional() @IsUUID()
  lessonId?: string;
}

