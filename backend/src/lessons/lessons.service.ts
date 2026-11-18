// src/lessons/lessons.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { CulturalArea, DifficultyLevel } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';

@Injectable()
export class LessonsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateLessonDto) {
    // Verificar que la categoría existe
    const category = await this.prisma.category.findUnique({
      where: { id: dto.categoryId },
    });
    if (!category) throw new NotFoundException('Categoría no encontrada');

    return this.prisma.lesson.create({ data: dto });
  }

  async findAll(params: {
    area?: CulturalArea;
    difficulty?: DifficultyLevel;
    categoryId?: string;
    onlyPublished?: boolean;
    page?: number;
    limit?: number;
    isAdmin?: boolean;
  }) {
    const { area, difficulty, categoryId, onlyPublished = true, isAdmin = false } = params;
    const pageNum = Number.isInteger(Number(params.page)) && Number(params.page) > 0 ? Number(params.page) : 1;
    const limitNum = Number.isInteger(Number(params.limit)) && Number(params.limit) > 0 ? Number(params.limit) : 20;
    const skip = (pageNum - 1) * limitNum;

    const where: any = {
      ...(area && { area }),
      ...(difficulty && { difficulty }),
      ...(categoryId && { categoryId }),
      ...(onlyPublished && { isPublished: true }),
      ...(!isAdmin && { isAdminOnly: false }),
    };

    const [lessons, total] = await Promise.all([
      this.prisma.lesson.findMany({
        where,
        include: {
          category: { select: { id: true, name: true, area: true } },
        },
        orderBy: [{ categoryId: 'asc' }, { orderIndex: 'asc' }],
        skip,
        take: limitNum,
      }),
      this.prisma.lesson.count({ where }),
    ]);

    return {
      data: lessons,
      meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
    };
  }

  async findOne(id: string) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
      include: {
        category: { select: { id: true, name: true, area: true } },
        activities: {
          where: { isPublished: true },
          select: { id: true, title: true, type: true, difficulty: true },
        },
      },
    });
    if (!lesson) throw new NotFoundException('Lección no encontrada');
    return lesson;
  }

  async update(id: string, dto: UpdateLessonDto) {
    await this.findOne(id);
    return this.prisma.lesson.update({ where: { id }, data: dto });
  }

  async publish(id: string) {
    await this.findOne(id);
    return this.prisma.lesson.update({
      where: { id },
      data: { isPublished: true },
    });
  }

  async unpublish(id: string) {
    await this.findOne(id);
    return this.prisma.lesson.update({
      where: { id },
      data: { isPublished: false },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.lesson.delete({ where: { id } });
    return { message: 'Lección eliminada' };
  }

  // Marcar lección como leída y sumar al progreso
  async markAsRead(lessonId: string, userId: string) {
    await this.findOne(lessonId);

    // Incrementar lessonsRead en progress del usuario
    await this.prisma.progress.updateMany({
      where: { userId },
      data: {
        lessonsRead: { increment: 1 },
        totalPoints: { increment: 5 }, // 5 pts por leer una lección
        lastActivityAt: new Date(),
      },
    });

    return { message: 'Lección marcada como leída', pointsEarned: 5 };
  }
}

