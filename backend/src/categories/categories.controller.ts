// src/categories/categories.controller.ts

import {
  Body, Controller, Delete, Get, Headers, Param, Patch, Post, Query, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { CulturalArea, Role } from '@prisma/client';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { Public } from '../common/decorators/public.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@ApiTags('categories')
@ApiBearerAuth('JWT')
@UseGuards(RolesGuard)
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Crear categoría cultural (solo admin)' })
  create(@Body() dto: CreateCategoryDto) {
    return this.categoriesService.create(dto);
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Listar todas las categorías culturales (público)' })
  @ApiQuery({ name: 'area', enum: CulturalArea, required: false })
  findAll(@Query('area') area?: CulturalArea, @Headers('authorization') authHeader?: string) {
    let isAdmin = false;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      try {
        const token = authHeader.split(' ')[1];
        const payload: any = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
        if (payload?.role === 'administrador') isAdmin = true;
      } catch {}
    }
    // Administrators need archived categories for the content management screen.
    return this.categoriesService.findAll(area, !isAdmin, isAdmin);
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Ver categoría con sus lecciones y quizzes (público)' })
  findOne(@Param('id') id: string) {
    return this.categoriesService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Actualizar categoría (solo admin)' })
  update(@Param('id') id: string, @Body() dto: UpdateCategoryDto) {
    return this.categoriesService.update(id, dto);
  }

  @Delete(':id')
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Eliminar categoría (solo admin)' })
  remove(@Param('id') id: string) {
    return this.categoriesService.remove(id);
  }
}

