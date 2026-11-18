// src/activities/activities.controller.ts

import {
  Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ActivityType, CulturalArea, DifficultyLevel, Role } from '@prisma/client';
import { ActivitiesService } from './activities.service';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { Public } from '../common/decorators/public.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@ApiTags('activities')
@ApiBearerAuth('JWT')
@UseGuards(RolesGuard)
@Controller('activities')
export class ActivitiesController {
  constructor(private readonly activitiesService: ActivitiesService) {}

  @Post()
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Crear actividad educativa (solo admin)' })
  create(@Body() dto: CreateActivityDto) {
    return this.activitiesService.create(dto);
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Listar actividades publicadas (público)' })
  @ApiQuery({ name: 'area', enum: CulturalArea, required: false })
  @ApiQuery({ name: 'type', enum: ActivityType, required: false })
  @ApiQuery({ name: 'difficulty', enum: DifficultyLevel, required: false })
  @ApiQuery({ name: 'categoryId', required: false })
  findAll(
    @Query('area') area?: CulturalArea,
    @Query('type') type?: ActivityType,
    @Query('difficulty') difficulty?: DifficultyLevel,
    @Query('categoryId') categoryId?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.activitiesService.findAll({ area, type, difficulty, categoryId, page, limit });
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Ver actividad (público)' })
  findOne(@Param('id') id: string) {
    return this.activitiesService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Actualizar actividad (solo admin)' })
  update(@Param('id') id: string, @Body() dto: UpdateActivityDto) {
    return this.activitiesService.update(id, dto);
  }

  @Patch(':id/publish')
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Publicar actividad' })
  publish(@Param('id') id: string) {
    return this.activitiesService.publish(id);
  }

  @Patch(':id/unpublish')
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Despublicar actividad' })
  unpublish(@Param('id') id: string) {
    return this.activitiesService.unpublish(id);
  }

  @Delete(':id')
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Eliminar actividad (solo admin)' })
  remove(@Param('id') id: string) {
    return this.activitiesService.remove(id);
  }
}

