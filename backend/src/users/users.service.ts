// src/users/users.service.ts

import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcryptjs';
import { Role } from '@prisma/client';

// Campos seguros que se devuelven al cliente (nunca la contraseña)
const USER_SELECT = {
  id: true,
  email: true,
  username: true,
  firstName: true,
  lastName: true,
  role: true,
  isActive: true,
  avatarUrl: true,
  createdAt: true,
  updatedAt: true,
};

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  // Listar todos los usuarios (solo admin)
  async findAll(role?: Role, page = 1, limit = 20) {
    const pageNum = Number.isInteger(Number(page)) && Number(page) > 0 ? Number(page) : 1;
    const limitNum = Number.isInteger(Number(limit)) && Number(limit) > 0 ? Number(limit) : 20;
    const skip = (pageNum - 1) * limitNum;
    const where = role ? { role } : {};

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        select: USER_SELECT,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limitNum,
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      data: users,
      meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
    };
  }

  // Obtener un usuario por ID
  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        ...USER_SELECT,
        progress: {
          select: {
            totalPoints: true,
            currentLevel: true,
            currentStreak: true,
            quizzesCompleted: true,
            lessonsRead: true,
            activitiesDone: true,
            badges: {
              include: { badge: true },
              orderBy: { earnedAt: 'desc' },
            },
          },
        },
        results: {
          select: {
            id: true,
            score: true,
            percentage: true,
            passed: true,
            completedAt: true,
            quiz: { select: { title: true, area: true } },
            activity: { select: { title: true, area: true } },
          },
          orderBy: { completedAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!user) throw new NotFoundException('Usuario no encontrado');
    return user;
  }

  // Actualizar datos del usuario
  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('Usuario no encontrado');

    const data: any = { ...updateUserDto };

    // Si viene nueva contraseña, hashear
    if (updateUserDto.password) {
      data.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    // Verificar email único si cambia
    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existing = await this.prisma.user.findUnique({
        where: { email: updateUserDto.email },
      });
      if (existing) throw new BadRequestException('El email ya está en uso');
    }

    const updated = await this.prisma.user.update({
      where: { id },
      data,
      select: USER_SELECT,
    });

    return updated;
  }

  // Activar/desactivar usuario (admin)
  async toggleActive(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('Usuario no encontrado');

    return this.prisma.user.update({
      where: { id },
      data: { isActive: !user.isActive },
      select: USER_SELECT,
    });
  }

  // Eliminar usuario (admin)
  async remove(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('Usuario no encontrado');

    await this.prisma.user.delete({ where: { id } });
    return { message: 'Usuario eliminado correctamente' };
  }

  // Cambiar rol de usuario (admin)
  async changeRole(id: string, role: Role) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('Usuario no encontrado');

    return this.prisma.user.update({
      where: { id },
      data: { role },
      select: USER_SELECT,
    });
  }
}

