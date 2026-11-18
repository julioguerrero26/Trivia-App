// src/lessons/lessons.controller.ts

import {
  Body, Controller, Delete, Get, Headers, Param, Patch, Post, Query, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { CulturalArea, DifficultyLevel, Role } from '@prisma/client';
import { LessonsService } from './lessons.service';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@ApiTags('lessons')
@ApiBearerAuth('JWT')
@UseGuards(RolesGuard)
@Controller('lessons')
export class LessonsController {
  constructor(private readonly lessonsService: LessonsService) {}

  @Post()
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Crear lección (solo admin)' })
  create(@Body() dto: CreateLessonDto) {
    return this.lessonsService.create(dto);
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Listar lecciones publicadas (público)' })
  @ApiQuery({ name: 'area', enum: CulturalArea, required: false })
  @ApiQuery({ name: 'difficulty', enum: DifficultyLevel, required: false })
  @ApiQuery({ name: 'categoryId', type: String, required: false })
  @ApiQuery({ name: 'page', type: Number, required: false })
  @ApiQuery({ name: 'limit', type: Number, required: false })
  findAll(
    @Query('area') area?: CulturalArea,
    @Query('difficulty') difficulty?: DifficultyLevel,
    @Query('categoryId') categoryId?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Headers('authorization') authHeader?: string,
  ) {
    let isAdmin = false;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      try {
        const token = authHeader.split(' ')[1];
        const payload: any = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
        if (payload?.role === 'administrador') isAdmin = true;
      } catch {}
    }
    return this.lessonsService.findAll({ area, difficulty, categoryId, page, limit, isAdmin });
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Ver lección completa (público)' })
  findOne(@Param('id') id: string) {
    return this.lessonsService.findOne(id);
  }

  @Post(':id/read')
  @ApiOperation({ summary: 'Marcar lección como leída (+5 puntos)' })
  markAsRead(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.lessonsService.markAsRead(id, userId);
  }

  @Patch(':id')
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Actualizar lección (solo admin)' })
  update(@Param('id') id: string, @Body() dto: UpdateLessonDto) {
    return this.lessonsService.update(id, dto);
  }

  @Patch(':id/publish')
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Publicar lección (solo admin)' })
  publish(@Param('id') id: string) {
    return this.lessonsService.publish(id);
  }

  @Patch(':id/unpublish')
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Despublicar lección (solo admin)' })
  unpublish(@Param('id') id: string) {
    return this.lessonsService.unpublish(id);
  }

  @Delete(':id')
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Eliminar lección (solo admin)' })
  remove(@Param('id') id: string) {
    return this.lessonsService.remove(id);
  }
}

