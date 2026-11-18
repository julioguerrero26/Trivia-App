// src/questions/questions.service.ts

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';

@Injectable()
export class QuestionsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateQuestionDto) {
    const quiz = await this.prisma.quiz.findUnique({ where: { id: dto.quizId } });
    if (!quiz) throw new NotFoundException('Cuestionario no encontrado');

    // Validar que haya exactamente 1 respuesta correcta
    if (dto.options) {
      const correctOptions = dto.options.filter((o) => o.isCorrect);
      if (correctOptions.length !== 1) {
        throw new BadRequestException('Debe haber exactamente una respuesta correcta');
      }
    }

    const { options, ...questionData } = dto;
    return this.prisma.question.create({
      data: {
        ...questionData,
        ...(options && {
          options: { create: options },
        }),
      },
      include: { options: { orderBy: { orderIndex: 'asc' } } },
    });
  }

  async findByQuiz(quizId: string, includeCorrect = false) {
    return this.prisma.question.findMany({
      where: { quizId },
      include: {
        options: {
          select: {
            id: true,
            text: true,
            orderIndex: true,
            ...(includeCorrect && { isCorrect: true }),
          },
          orderBy: { orderIndex: 'asc' },
        },
      },
      orderBy: { orderIndex: 'asc' },
    });
  }

  async findOne(id: string) {
    const question = await this.prisma.question.findUnique({
      where: { id },
      include: {
        options: { orderBy: { orderIndex: 'asc' } },
        quiz: { select: { id: true, title: true } },
      },
    });
    if (!question) throw new NotFoundException('Pregunta no encontrada');
    return question;
  }

  async update(id: string, dto: UpdateQuestionDto) {
    await this.findOne(id);
    const { options, ...questionData } = dto;
    return this.prisma.question.update({
      where: { id },
      data: questionData,
      include: { options: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.question.delete({ where: { id } });
    return { message: 'Pregunta eliminada' };
  }

  // Agregar opción de respuesta a una pregunta
  async addOption(questionId: string, optionData: { text: string; isCorrect: boolean; orderIndex?: number }) {
    await this.findOne(questionId);
    return this.prisma.answer.create({
      data: { ...optionData, questionId },
    });
  }

  // Eliminar una opción
  async removeOption(optionId: string) {
    const option = await this.prisma.answer.findUnique({ where: { id: optionId } });
    if (!option) throw new NotFoundException('Opción no encontrada');
    await this.prisma.answer.delete({ where: { id: optionId } });
    return { message: 'Opción eliminada' };
  }
}

