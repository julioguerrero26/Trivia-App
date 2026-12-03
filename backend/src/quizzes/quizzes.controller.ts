// src/quizzes/quizzes.controller.ts

import {
  Body, Controller, Delete, Get, Headers, Param, Patch, Post, Query, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { CulturalArea, DifficultyLevel, Role } from '@prisma/client';
import { QuizzesService } from './quizzes.service';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { UpdateQuizDto } from './dto/update-quiz.dto';
import { SubmitQuizDto } from './dto/submit-quiz.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@ApiTags('quizzes')
@ApiBearerAuth('JWT')
@UseGuards(RolesGuard)
@Controller('quizzes')
export class QuizzesController {
  constructor(private readonly quizzesService: QuizzesService) { }

  @Post()
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Crear cuestionario (admin o maestro)' })
  create(@Body() dto: CreateQuizDto, @CurrentUser() user: any) {
    return this.quizzesService.create(dto, user.id);
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Listar cuestionarios publicados (público)' })
  @ApiQuery({ name: 'area', enum: CulturalArea, required: false })
  @ApiQuery({ name: 'difficulty', enum: DifficultyLevel, required: false })
  @ApiQuery({ name: 'categoryId', required: false })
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
      } catch { }
    }
    return this.quizzesService.findAll({ area, difficulty, categoryId, page, limit, isAdmin });
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Ver cuestionario con preguntas (público, sin revelar respuestas)' })
  findOne(@Param('id') id: string, @Headers('authorization') authHeader?: string) {
    let userRole = 'alumno';
    if (authHeader && authHeader.startsWith('Bearer ')) {
      try {
        const token = authHeader.split(' ')[1];
        const payload: any = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
        if (payload?.role) userRole = payload.role;
      } catch { }
    }
    return this.quizzesService.findOne(id, false, userRole);
  }

  @Get(':id/admin')
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Ver cuestionario con respuestas correctas (admin/maestro)' })
  findOneAdmin(@Param('id') id: string) {
    return this.quizzesService.findOne(id, true);
  }

  @Post(':id/submit')
  @ApiOperation({ summary: 'Enviar respuestas del cuestionario y obtener resultado' })
  submitQuiz(
    @Param('id') id: string,
    @CurrentUser() user: any,
    @Body() dto: SubmitQuizDto,
  ) {
    return this.quizzesService.submitQuiz(id, user.id, dto);
  }

  @Patch(':id')
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Actualizar cuestionario (admin o maestro que lo creó)' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateQuizDto,
    @CurrentUser() user: any,
  ) {
    return this.quizzesService.update(id, dto, user.id, user.role);
  }

  @Patch(':id/publish')
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Publicar cuestionario' })
  publish(@Param('id') id: string) {
    return this.quizzesService.publish(id);
  }

  @Patch(':id/unpublish')
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Despublicar cuestionario' })
  unpublish(@Param('id') id: string) {
    return this.quizzesService.unpublish(id);
  }

  @Delete(':id')
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Eliminar cuestionario (admin o maestro que lo creó)' })
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.quizzesService.remove(id, user.id, user.role);
  }
}

