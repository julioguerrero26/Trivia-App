// src/badges/dto/create-badge.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, IsUrl, MaxLength, Min, MinLength } from 'class-validator';

export class CreateBadgeDto {
  @ApiProperty({ example: 'Explorador Cultural' })
  @IsString() @MinLength(3) @MaxLength(100)
  name: string;

  @ApiProperty({ example: 'Completaste quizzes de las 4 áreas culturales' })
  @IsString() @MinLength(10) @MaxLength(500)
  description: string;

  @ApiPropertyOptional()
  @IsOptional() @IsUrl()
  imageUrl?: string;

  @ApiProperty({ example: 'Completar al menos 1 quiz de cada área' })
  @IsString() @MinLength(5)
  condition: string;

  @ApiPropertyOptional({ default: 0 })
  @IsOptional() @IsInt() @Min(0)
  pointsReward?: number;
}

