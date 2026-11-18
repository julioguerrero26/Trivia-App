// src/badges/badges.controller.ts

import {
  Body, Controller, Delete, Get, Param, Patch, Post, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { BadgesService } from './badges.service';
import { CreateBadgeDto } from './dto/create-badge.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@ApiTags('badges')
@ApiBearerAuth('JWT')
@UseGuards(RolesGuard)
@Controller('badges')
export class BadgesController {
  constructor(private readonly badgesService: BadgesService) {}

  @Post()
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Crear insignia (solo admin)' })
  create(@Body() dto: CreateBadgeDto) {
    return this.badgesService.create(dto);
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Listar todas las insignias (público)' })
  findAll() {
    return this.badgesService.findAll();
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Ver insignia (público)' })
  findOne(@Param('id') id: string) {
    return this.badgesService.findOne(id);
  }

  @Get('my/badges')
  @ApiOperation({ summary: 'Ver mis insignias ganadas' })
  getMyBadges(@CurrentUser('id') userId: string) {
    return this.badgesService.getMyBadges(userId);
  }

  @Patch(':id')
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Actualizar insignia (solo admin)' })
  update(@Param('id') id: string, @Body() dto: Partial<CreateBadgeDto>) {
    return this.badgesService.update(id, dto);
  }

  @Delete(':id')
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Eliminar insignia (solo admin)' })
  remove(@Param('id') id: string) {
    return this.badgesService.remove(id);
  }
}

