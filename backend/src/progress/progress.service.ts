// src/progress/progress.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProgressService {
  constructor(private readonly prisma: PrismaService) {}

  // Obtener progreso completo del usuario autenticado
  async getMyProgress(userId: string) {
    const progress = await this.prisma.progress.findUnique({
      where: { userId },
      include: {
        badges: {
          include: { badge: true },
          orderBy: { earnedAt: 'desc' },
        },
        user: {
          select: { username: true, firstName: true, lastName: true, avatarUrl: true },
        },
      },
    });

    if (!progress) throw new NotFoundException('Progreso no encontrado');

    // Calcular puntos al siguiente nivel (100 puntos por nivel)
    const pointsForNextLevel = progress.currentLevel * 100;
    const pointsInCurrentLevel = progress.totalPoints % pointsForNextLevel;

    return {
      ...progress,
      levelInfo: {
        currentLevel: progress.currentLevel,
        pointsInCurrentLevel,
        pointsForNextLevel,
        progressPercentage: Math.round((pointsInCurrentLevel / pointsForNextLevel) * 100),
      },
    };
  }

  // Leaderboard (ranking de usuarios)
  async getLeaderboard(limit = 10) {
    const topUsers = await this.prisma.progress.findMany({
      orderBy: { totalPoints: 'desc' },
      take: limit,
      include: {
        user: {
          select: { id: true, username: true, firstName: true, lastName: true, avatarUrl: true },
        },
        badges: { include: { badge: true } },
      },
    });

    return topUsers.map((p, index) => ({
      rank: index + 1,
      userId: p.userId,
      username: p.user.username,
      displayName: `${p.user.firstName} ${p.user.lastName}`,
      avatarUrl: p.user.avatarUrl,
      totalPoints: p.totalPoints,
      currentLevel: p.currentLevel,
      quizzesCompleted: p.quizzesCompleted,
      currentStreak: p.currentStreak,
      badgesCount: p.badges.length,
    }));
  }

  // Progreso de un usuario específico (admin/maestro)
  async getUserProgress(userId: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('Usuario no encontrado');
    return this.getMyProgress(userId);
  }

  // Verificar y otorgar insignias según logros
  async checkAndAwardBadges(userId: string) {
    const progress = await this.prisma.progress.findUnique({
      where: { userId },
      include: { badges: true },
    });

    if (!progress) return;

    const earnedBadgeIds = progress.badges.map((ub) => ub.badgeId);
    const allBadges = await this.prisma.badge.findMany();
    const newBadges: string[] = [];

    for (const badge of allBadges) {
      if (earnedBadgeIds.includes(badge.id)) continue;

      let shouldAward = false;

      // Lógica de condiciones por nombre de insignia
      if (badge.name === 'Primer Paso' && progress.quizzesCompleted >= 1) {
        shouldAward = true;
      } else if (badge.name === 'Racha de 7 días' && progress.currentStreak >= 7) {
        shouldAward = true;
      }

      if (shouldAward) {
        await this.prisma.userBadge.create({
          data: { progressId: progress.id, badgeId: badge.id },
        });
        await this.prisma.progress.update({
          where: { userId },
          data: { totalPoints: { increment: badge.pointsReward } },
        });
        newBadges.push(badge.name);
      }
    }

    return newBadges;
  }

  // Actualizar racha diaria
  async updateStreak(userId: string) {
    const progress = await this.prisma.progress.findUnique({ where: { userId } });
    if (!progress) return;

    const now = new Date();
    const lastActivity = progress.lastActivityAt;

    if (!lastActivity) {
      await this.prisma.progress.update({
        where: { userId },
        data: { currentStreak: 1, lastActivityAt: now },
      });
      return;
    }

    const diffHours = (now.getTime() - lastActivity.getTime()) / (1000 * 60 * 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays === 1) {
      // Continúa la racha
      const newStreak = progress.currentStreak + 1;
      await this.prisma.progress.update({
        where: { userId },
        data: {
          currentStreak: newStreak,
          longestStreak: Math.max(progress.longestStreak, newStreak),
          lastActivityAt: now,
        },
      });
    } else if (diffDays > 1) {
      // Se rompió la racha
      await this.prisma.progress.update({
        where: { userId },
        data: { currentStreak: 1, lastActivityAt: now },
      });
    }
  }
}

