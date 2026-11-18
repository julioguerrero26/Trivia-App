// src/categories/categories.service.ts

import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CulturalArea } from '@prisma/client';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateCategoryDto) {
    const existing = await this.prisma.category.findUnique({
      where: { name: dto.name },
    });
    if (existing) throw new ConflictException('Ya existe una categoría con ese nombre');

    return this.prisma.category.create({ data: dto });
  }

  async findAll(area?: CulturalArea, onlyActive = true, isAdmin = false) {
    return this.prisma.category.findMany({
      where: {
        ...(area && { area }),
        ...(onlyActive && { isActive: true }),
        ...(!isAdmin && { isAdminOnly: false }),
      },
      include: {
        _count: {
          select: { lessons: true, activities: true, quizzes: true },
        },
      },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    const category = await this.prisma.category.findUnique({
      where: { id },
      include: {
        lessons: {
          where: { isPublished: true },
          select: { id: true, title: true, summary: true, difficulty: true, orderIndex: true },
          orderBy: { orderIndex: 'asc' },
        },
        activities: {
          where: { isPublished: true },
          select: { id: true, title: true, description: true, type: true, difficulty: true },
        },
        quizzes: {
          where: { isPublished: true },
          select: { id: true, title: true, description: true, difficulty: true, timeLimit: true },
        },
        _count: { select: { lessons: true, activities: true, quizzes: true } },
      },
    });

    if (!category) throw new NotFoundException('Categoría no encontrada');
    return category;
  }

  async update(id: string, dto: UpdateCategoryDto) {
    await this.findOne(id);
    return this.prisma.category.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.category.delete({ where: { id } });
    return { message: 'Categoría eliminada' };
  }
}

