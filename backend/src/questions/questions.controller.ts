// src/questions/questions.controller.ts

import {
  Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { QuestionsService } from './questions.service';
import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@ApiTags('questions')
@ApiBearerAuth('JWT')
@UseGuards(RolesGuard)
@Controller('questions')
export class QuestionsController {
  constructor(private readonly questionsService: QuestionsService) {}

  @Post()
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Crear pregunta con opciones (admin/maestro)' })
  create(@Body() dto: CreateQuestionDto) {
    return this.questionsService.create(dto);
  }

  @Get('by-quiz/:quizId')
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Listar preguntas de un quiz con respuestas correctas (admin/maestro)' })
  findByQuiz(@Param('quizId') quizId: string) {
    return this.questionsService.findByQuiz(quizId, true);
  }

  @Get(':id')
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Ver pregunta completa (admin/maestro)' })
  findOne(@Param('id') id: string) {
    return this.questionsService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Actualizar pregunta (admin/maestro)' })
  update(@Param('id') id: string, @Body() dto: UpdateQuestionDto) {
    return this.questionsService.update(id, dto);
  }

  @Post(':id/options')
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Agregar opción a una pregunta' })
  addOption(
    @Param('id') id: string,
    @Body() optionData: { text: string; isCorrect: boolean; orderIndex?: number },
  ) {
    return this.questionsService.addOption(id, optionData);
  }

  @Delete('options/:optionId')
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Eliminar opción de respuesta' })
  removeOption(@Param('optionId') optionId: string) {
    return this.questionsService.removeOption(optionId);
  }

  @Delete(':id')
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Eliminar pregunta (admin/maestro)' })
  remove(@Param('id') id: string) {
    return this.questionsService.remove(id);
  }
}

