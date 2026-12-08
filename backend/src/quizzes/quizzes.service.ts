// src/quizzes/quizzes.service.ts

import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CulturalArea, DifficultyLevel, Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { UpdateQuizDto } from './dto/update-quiz.dto';
import { SubmitQuizDto } from './dto/submit-quiz.dto';

@Injectable()
export class QuizzesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateQuizDto, userId: string) {
    const category = await this.prisma.category.findUnique({ where: { id: dto.categoryId } });
    if (!category) throw new NotFoundException('Categoría no encontrada');

    return this.prisma.quiz.create({
      data: {
        ...dto,
        createdById: userId,
      },
      include: {
        category: { select: { id: true, name: true, area: true } },
        createdBy: { select: { id: true, username: true, role: true } },
      },
    });
  }

  async findAll(params: {
    area?: CulturalArea;
    difficulty?: DifficultyLevel;
    categoryId?: string;
    createdById?: string;
    onlyPublished?: boolean;
    page?: number;
    limit?: number;
    isAdmin?: boolean;
  }) {
    const {
      area, difficulty, categoryId, createdById,
      onlyPublished = true, isAdmin = false,
    } = params;
    const pageNum = Number.isInteger(Number(params.page)) && Number(params.page) > 0 ? Number(params.page) : 1;
    const limitNum = Number.isInteger(Number(params.limit)) && Number(params.limit) > 0 ? Number(params.limit) : 20;
    const skip = (pageNum - 1) * limitNum;

    const where: any = {
      ...(area && { area }),
      ...(difficulty && { difficulty }),
      ...(categoryId && { categoryId }),
      ...(createdById && { createdById }),
      ...(onlyPublished && { isPublished: true }),
      ...(!isAdmin && { isAdminOnly: false }),
    };

    const [quizzes, total] = await Promise.all([
      this.prisma.quiz.findMany({
        where,
        include: {
          category: { select: { id: true, name: true, area: true } },
          createdBy: { select: { id: true, username: true } },
          _count: { select: { questions: true, results: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limitNum,
      }),
      this.prisma.quiz.count({ where }),
    ]);

    return {
      data: quizzes,
      meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
    };
  }

  async findOne(id: string, includeAnswers = false, userRole?: string) {
    const quiz = await this.prisma.quiz.findUnique({
      where: { id },
      include: {
        category: { select: { id: true, name: true, area: true } },
        createdBy: { select: { id: true, username: true, role: true } },
        questions: {
          include: {
            options: {
              select: {
                id: true,
                text: true,
                orderIndex: true,
                // isCorrect solo se incluye si es admin/maestro o si se pide explícitamente
                ...(includeAnswers && { isCorrect: true }),
              },
              orderBy: { orderIndex: 'asc' },
            },
          },
          orderBy: { orderIndex: 'asc' },
        },
        _count: { select: { questions: true, results: true } },
      },
    });

    if (!quiz) throw new NotFoundException('Cuestionario no encontrado');
    if (quiz.isAdminOnly && userRole !== 'administrador') {
      throw new ForbiddenException('Este cuestionario es exclusivo para administradores');
    }
    return quiz;
  }

  // Enviar respuestas y calcular resultado
  async submitQuiz(quizId: string, userId: string, dto: SubmitQuizDto) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('Usuario no encontrado');

    const quiz = await this.prisma.quiz.findUnique({
      where: { id: quizId },
      include: {
        questions: {
          include: { options: true },
          orderBy: { orderIndex: 'asc' },
        },
      },
    });

    if (!quiz) throw new NotFoundException('Cuestionario no encontrado');
    if (!quiz.isPublished) throw new BadRequestException('El cuestionario no está disponible');
    if (quiz.isAdminOnly && user.role !== 'administrador') {
      throw new ForbiddenException('Este cuestionario es exclusivo para administradores');
    }

    // Evaluar respuestas
    let correctCount = 0;
    let totalPoints = 0;
    let maxPoints = 0;
    const userAnswersData: any[] = [];
    const review: {
      questionId: string;
      questionText: string;
      selectedAnswerId: string | null;
      selectedAnswer: string | null;
      correctAnswerId: string | null;
      correctAnswer: string | null;
      isCorrect: boolean;
      explanation: string | null;
    }[] = [];

    for (const question of quiz.questions) {
      maxPoints += question.points;
      const userAnswer = dto.answers.find((a) => a.questionId === question.id);
      const selectedOption = userAnswer
        ? question.options.find((o) => o.id === userAnswer.answerId)
        : undefined;
      const correctOption = question.options.find((o) => o.isCorrect);
      const isCorrect = Boolean(selectedOption?.isCorrect);

      if (selectedOption) {
        if (isCorrect) {
          correctCount++;
          totalPoints += question.points;
        }

        userAnswersData.push({
          questionId: question.id,
          answerId: selectedOption.id,
          isCorrect,
        });
      }

      // Repaso completo (incluye preguntas sin responder) para mostrar
      // las respuestas incorrectas y su explicación al finalizar.
      review.push({
        questionId: question.id,
        questionText: (question as any).text ?? '',
        selectedAnswerId: selectedOption?.id ?? null,
        selectedAnswer: (selectedOption as any)?.text ?? null,
        correctAnswerId: (correctOption as any)?.id ?? null,
        correctAnswer: (correctOption as any)?.text ?? null,
        isCorrect,
        explanation: (question as any).explanation ?? null,
      });
    }

    const wrongCount = quiz.questions.length - correctCount;
    const percentage = maxPoints > 0 ? Math.round((totalPoints / maxPoints) * 100) : 0;
    const passed = percentage >= quiz.passingScore;

    // Guardar resultado y respuestas del usuario
    const result = await this.prisma.result.create({
      data: {
        userId,
        quizId,
        score: totalPoints,
        maxScore: maxPoints,
        percentage,
        correctAnswers: correctCount,
        wrongAnswers: wrongCount,
        timeTaken: dto.timeTaken,
        passed,
        userAnswers: {
          create: userAnswersData,
        },
      },
      include: {
        quiz: { select: { title: true, area: true, passingScore: true } },
        userAnswers: {
          include: {
            question: { select: { text: true, explanation: true } },
            answer: { select: { text: true, isCorrect: true } },
          },
        },
      },
    });

    // Actualizar progreso del usuario
    const pointsEarned = totalPoints + (passed ? 20 : 0); // bonus por aprobar
    await this.prisma.progress.updateMany({
      where: { userId },
      data: {
        totalPoints: { increment: pointsEarned },
        quizzesCompleted: { increment: 1 },
        lastActivityAt: new Date(),
      },
    });

    return {
      result,
      summary: {
        totalQuestions: quiz.questions.length,
        correctAnswers: correctCount,
        wrongAnswers: wrongCount,
        score: totalPoints,
        maxScore: maxPoints,
        percentage,
        passed,
        pointsEarned,
      },
      review,
    };
  }

  async update(id: string, dto: UpdateQuizDto, userId: string, userRole: Role) {
    const quiz = await this.findOne(id, true);

    // Maestros solo pueden editar sus propios quizzes; admin puede editar todos
    if (userRole !== Role.administrador && quiz.createdBy.id !== userId) {
      throw new ForbiddenException('No tienes permiso para editar este cuestionario');
    }

    return this.prisma.quiz.update({ where: { id }, data: dto });
  }

  async publish(id: string) {
    await this.findOne(id, true);
    return this.prisma.quiz.update({ where: { id }, data: { isPublished: true } });
  }

  async unpublish(id: string) {
    await this.findOne(id, true);
    return this.prisma.quiz.update({ where: { id }, data: { isPublished: false } });
  }

  async remove(id: string, userId: string, userRole: Role) {
    const quiz = await this.findOne(id, true);

    if (userRole !== Role.administrador && quiz.createdBy.id !== userId) {
      throw new ForbiddenException('No tienes permiso para eliminar este cuestionario');
    }

    await this.prisma.quiz.delete({ where: { id } });
    return { message: 'Cuestionario eliminado' };
  }
}

