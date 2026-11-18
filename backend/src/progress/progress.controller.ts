// src/progress/progress.controller.ts

import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { ProgressService } from './progress.service';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

import { Public } from '../common/decorators/public.decorator';

@ApiTags('progress')
@ApiBearerAuth('JWT')
@UseGuards(RolesGuard)
@Controller('progress')
export class ProgressController {
  constructor(private readonly progressService: ProgressService) {}

  @Get('my')
  @ApiOperation({ summary: 'Ver mi progreso, puntos, nivel e insignias' })
  getMyProgress(@CurrentUser('id') userId: string) {
    return this.progressService.getMyProgress(userId);
  }

  @Public()
  @Get('leaderboard')
  @ApiOperation({ summary: 'Ranking de los mejores jugadores (público)' })
  @ApiQuery({ name: 'limit', type: Number, required: false })
  getLeaderboard(@Query('limit') limit?: number) {
    const limitNum = Number.isInteger(Number(limit)) && Number(limit) > 0 ? Number(limit) : 10;
    return this.progressService.getLeaderboard(limitNum);
  }

  @Get('user/:userId')
  @Roles(Role.administrador, Role.maestro)
  @ApiOperation({ summary: 'Ver progreso de un usuario (admin/maestro)' })
  getUserProgress(@Param('userId') userId: string) {
    return this.progressService.getUserProgress(userId);
  }
}

