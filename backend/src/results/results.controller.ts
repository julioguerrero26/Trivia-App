// src/results/results.controller.ts

import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { ResultsService } from './results.service';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@ApiTags('results')
@ApiBearerAuth('JWT')
@UseGuards(RolesGuard)
@Controller('results')
export class ResultsController {
  constructor(private readonly resultsService: ResultsService) {}

  @Get('my')
  @ApiOperation({ summary: 'Ver mis resultados (historial personal)' })
  findMyResults(
    @CurrentUser('id') userId: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.resultsService.findMyResults(userId, page, limit);
  }

  @Get()
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Listar todos los resultados (admin/maestro)' })
  @ApiQuery({ name: 'userId', required: false })
  @ApiQuery({ name: 'quizId', required: false })
  @ApiQuery({ name: 'activityId', required: false })
  @ApiQuery({ name: 'passed', type: Boolean, required: false })
  findAll(
    @Query('userId') userId?: string,
    @Query('quizId') quizId?: string,
    @Query('activityId') activityId?: string,
    @Query('passed') passed?: boolean,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.resultsService.findAll({ userId, quizId, activityId, passed, page, limit });
  }

  @Get('quiz/:quizId/stats')
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Estadísticas de un cuestionario (admin/maestro)' })
  getQuizStats(@Param('quizId') quizId: string) {
    return this.resultsService.getQuizStats(quizId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Ver detalle de un resultado (propietario o admin/maestro)' })
  findOne(@Param('id') id: string, @CurrentUser() user: any) {
    return this.resultsService.findOne(id, user.id, user.role);
  }
}

