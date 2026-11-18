// src/categories/dto/create-category.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsUrl, MaxLength, MinLength } from 'class-validator';
import { CulturalArea } from '@prisma/client';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Historia de México' })
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  name: string;

  @ApiProperty({ enum: CulturalArea, example: 'historia' })
  @IsEnum(CulturalArea)
  area: CulturalArea;

  @ApiProperty({ example: 'Aprende sobre la rica historia de México' })
  @IsString()
  @MinLength(10)
  @MaxLength(500)
  description: string;

  @ApiPropertyOptional({ example: 'https://example.com/img.jpg' })
  @IsOptional()
  @IsUrl()
  imageUrl?: string;
}

