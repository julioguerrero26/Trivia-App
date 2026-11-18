// src/activities/activities.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { ActivityType, CulturalArea, DifficultyLevel } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';

@Injectable()
export class ActivitiesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateActivityDto) {
    const category = await this.prisma.category.findUnique({
      where: { id: dto.categoryId },
    });
    if (!category) throw new NotFoundException('Categoría no encontrada');

    if (dto.lessonId) {
      const lesson = await this.prisma.lesson.findUnique({ where: { id: dto.lessonId } });
      if (!lesson) throw new NotFoundException('Lección no encontrada');
    }

    return this.prisma.activity.create({ data: dto });
  }

  async findAll(params: {
    area?: CulturalArea;
    type?: ActivityType;
    difficulty?: DifficultyLevel;
    categoryId?: string;
    onlyPublished?: boolean;
    page?: number;
    limit?: number;
  }) {
    const { area, type, difficulty, categoryId, onlyPublished = true } = params;
    const pageNum = Number.isInteger(Number(params.page)) && Number(params.page) > 0 ? Number(params.page) : 1;
    const limitNum = Number.isInteger(Number(params.limit)) && Number(params.limit) > 0 ? Number(params.limit) : 20;
    const skip = (pageNum - 1) * limitNum;
    const where: any = {
      ...(area && { area }),
      ...(type && { type }),
      ...(difficulty && { difficulty }),
      ...(categoryId && { categoryId }),
      ...(onlyPublished && { isPublished: true }),
    };

    const [activities, total] = await Promise.all([
      this.prisma.activity.findMany({
        where,
        include: {
          category: { select: { id: true, name: true, area: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limitNum,
      }),
      this.prisma.activity.count({ where }),
    ]);

    return {
      data: activities,
      meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
    };
  }

  async findOne(id: string) {
    const activity = await this.prisma.activity.findUnique({
      where: { id },
      include: {
        category: { select: { id: true, name: true, area: true } },
        lesson: { select: { id: true, title: true } },
      },
    });
    if (!activity) throw new NotFoundException('Actividad no encontrada');
    return activity;
  }

  async update(id: string, dto: UpdateActivityDto) {
    await this.findOne(id);
    return this.prisma.activity.update({ where: { id }, data: dto });
  }

  async publish(id: string) {
    await this.findOne(id);
    return this.prisma.activity.update({ where: { id }, data: { isPublished: true } });
  }

  async unpublish(id: string) {
    await this.findOne(id);
    return this.prisma.activity.update({ where: { id }, data: { isPublished: false } });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.activity.delete({ where: { id } });
    return { message: 'Actividad eliminada' };
  }
}

