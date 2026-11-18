// src/results/results.service.ts

import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ResultsService {
  constructor(private readonly prisma: PrismaService) {}

  // Historial de resultados del usuario autenticado
  async findMyResults(userId: string, page = 1, limit = 20) {
    const pageNum = Number.isInteger(Number(page)) && Number(page) > 0 ? Number(page) : 1;
    const limitNum = Number.isInteger(Number(limit)) && Number(limit) > 0 ? Number(limit) : 20;
    const skip = (pageNum - 1) * limitNum;

    const [results, total] = await Promise.all([
      this.prisma.result.findMany({
        where: { userId },
        include: {
          quiz: { select: { id: true, title: true, area: true } },
          activity: { select: { id: true, title: true, area: true } },
        },
        orderBy: { completedAt: 'desc' },
        skip,
        take: limitNum,
      }),
      this.prisma.result.count({ where: { userId } }),
    ]);

    return {
      data: results,
      meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
    };
  }

  // Ver un resultado específico con detalle de respuestas
  async findOne(id: string, userId: string, userRole: Role) {
    const result = await this.prisma.result.findUnique({
      where: { id },
      include: {
        quiz: { select: { id: true, title: true, area: true, passingScore: true } },
        activity: { select: { id: true, title: true, area: true } },
        userAnswers: {
          include: {
            question: { select: { text: true, explanation: true } },
            answer: { select: { text: true, isCorrect: true } },
          },
        },
      },
    });

    if (!result) throw new NotFoundException('Resultado no encontrado');

    // Solo el dueño o admin/maestro pueden ver
    if (result.userId !== userId && userRole === Role.alumno) {
      throw new ForbiddenException('No tienes permiso para ver este resultado');
    }

    return result;
  }

  // Resultados de todos los usuarios (admin/maestro)
  async findAll(params: {
    userId?: string;
    quizId?: string;
    activityId?: string;
    passed?: boolean;
    page?: number;
    limit?: number;
  }) {
    const { userId, quizId, activityId, passed } = params;
    const pageNum = Number.isInteger(Number(params.page)) && Number(params.page) > 0 ? Number(params.page) : 1;
    const limitNum = Number.isInteger(Number(params.limit)) && Number(params.limit) > 0 ? Number(params.limit) : 20;
    const skip = (pageNum - 1) * limitNum;

    const where: any = {
      ...(userId && { userId }),
      ...(quizId && { quizId }),
      ...(activityId && { activityId }),
      ...(passed !== undefined && { passed }),
    };

    const [results, total] = await Promise.all([
      this.prisma.result.findMany({
        where,
        include: {
          user: { select: { id: true, username: true, firstName: true, lastName: true } },
          quiz: { select: { id: true, title: true, area: true } },
          activity: { select: { id: true, title: true } },
        },
        orderBy: { completedAt: 'desc' },
        skip,
        take: limitNum,
      }),
      this.prisma.result.count({ where }),
    ]);

    return {
      data: results,
      meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
    };
  }

  // Estadísticas de un quiz (admin/maestro)
  async getQuizStats(quizId: string) {
    const results = await this.prisma.result.findMany({
      where: { quizId },
      select: {
        score: true, maxScore: true, percentage: true, passed: true, timeTaken: true,
      },
    });

    if (!results.length) return { message: 'Sin resultados aún' };

    const total = results.length;
    const passed = results.filter((r) => r.passed).length;
    const avgPercentage = results.reduce((a, r) => a + r.percentage, 0) / total;
    const avgTime = results.filter((r) => r.timeTaken).reduce((a, r) => a + (r.timeTaken ?? 0), 0) / total;

    return {
      totalAttempts: total,
      passedCount: passed,
      failedCount: total - passed,
      passRate: Math.round((passed / total) * 100),
      averageScore: Math.round(avgPercentage),
      averageTimeSecs: Math.round(avgTime),
    };
  }
}

