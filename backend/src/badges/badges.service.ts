// src/badges/badges.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBadgeDto } from './dto/create-badge.dto';

@Injectable()
export class BadgesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateBadgeDto) {
    return this.prisma.badge.create({ data: dto });
  }

  async findAll() {
    return this.prisma.badge.findMany({
      include: { _count: { select: { userBadges: true } } },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    const badge = await this.prisma.badge.findUnique({
      where: { id },
      include: { _count: { select: { userBadges: true } } },
    });
    if (!badge) throw new NotFoundException('Insignia no encontrada');
    return badge;
  }

  async update(id: string, dto: Partial<CreateBadgeDto>) {
    await this.findOne(id);
    return this.prisma.badge.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.badge.delete({ where: { id } });
    return { message: 'Insignia eliminada' };
  }

  // Insignias del usuario actual
  async getMyBadges(userId: string) {
    const progress = await this.prisma.progress.findUnique({
      where: { userId },
      include: {
        badges: {
          include: { badge: true },
          orderBy: { earnedAt: 'desc' },
        },
      },
    });
    if (!progress) return [];
    return progress.badges;
  }
}

