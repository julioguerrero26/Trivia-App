import { Test, TestingModule } from '@nestjs/testing';
import { QuizzesService } from './quizzes.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';

describe('QuizzesService', () => {
  let quizzesService: QuizzesService;
  let prismaService: any;

  beforeEach(async () => {
    prismaService = {
      quiz: {
        findUnique: jest.fn(),
        findMany: jest.fn(),
        count: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
      category: {
        findUnique: jest.fn(),
      },
      user: {
        findUnique: jest.fn().mockResolvedValue({ id: 'user-1', role: 'alumno' }),
      },
      result: {
        create: jest.fn(),
      },
      progress: {
        updateMany: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        QuizzesService,
        {
          provide: PrismaService,
          useValue: prismaService,
        },
      ],
    }).compile();

    quizzesService = module.get<QuizzesService>(QuizzesService);
  });

  it('should be defined', () => {
    expect(quizzesService).toBeDefined();
  });

  describe('submitQuiz', () => {
    it('debe arrojar NotFoundException si el quiz no existe', async () => {
      prismaService.quiz.findUnique.mockResolvedValue(null);

      await expect(
        quizzesService.submitQuiz('invalid-id', 'user-1', { answers: [] }),
      ).rejects.toThrow(NotFoundException);
    });

    it('debe arrojar BadRequestException si el quiz no está publicado', async () => {
      prismaService.quiz.findUnique.mockResolvedValue({
        id: 'quiz-1',
        isPublished: false,
        questions: [],
      });

      await expect(
        quizzesService.submitQuiz('quiz-1', 'user-1', { answers: [] }),
      ).rejects.toThrow(BadRequestException);
    });

    it('debe evaluar correctamente respuestas y calcular puntuación', async () => {
      const mockQuiz = {
        id: 'quiz-1',
        title: 'Historia 1',
        area: 'historia',
        isPublished: true,
        passingScore: 50,
        questions: [
          {
            id: 'q-1',
            points: 10,
            options: [
              { id: 'opt-1', isCorrect: true },
              { id: 'opt-2', isCorrect: false },
            ],
          },
          {
            id: 'q-2',
            points: 10,
            options: [
              { id: 'opt-3', isCorrect: true },
              { id: 'opt-4', isCorrect: false },
            ],
          },
        ],
      };

      prismaService.quiz.findUnique.mockResolvedValue(mockQuiz);
      prismaService.result.create.mockImplementation((args: any) =>
        Promise.resolve({
          id: 'res-1',
          ...args.data,
        }),
      );
      prismaService.progress.updateMany.mockResolvedValue({ count: 1 });

      const submission = {
        answers: [
          { questionId: 'q-1', answerId: 'opt-1' }, // Correcta (10 pts)
          { questionId: 'q-2', answerId: 'opt-4' }, // Incorrecta (0 pts)
        ],
        timeTaken: 45,
      };

      const res = await quizzesService.submitQuiz('quiz-1', 'user-1', submission);

      expect(res.summary.correctAnswers).toBe(1);
      expect(res.summary.wrongAnswers).toBe(1);
      expect(res.summary.score).toBe(10);
      expect(res.summary.maxScore).toBe(20);
      expect(res.summary.percentage).toBe(50);
      expect(res.summary.passed).toBe(true);
    });

    it('Caja Blanca (Límite): debe marcar passed: false si el porcentaje está 1% abajo del passingScore', async () => {
      const mockQuiz = {
        id: 'quiz-2',
        title: 'Gastronomia',
        area: 'gastronomia',
        isPublished: true,
        passingScore: 60, // Requiere 60%
        questions: [
          {
            id: 'q-1',
            points: 10,
            options: [{ id: 'opt-1', isCorrect: true }, { id: 'opt-2', isCorrect: false }],
          },
          {
            id: 'q-2',
            points: 10,
            options: [{ id: 'opt-3', isCorrect: true }, { id: 'opt-4', isCorrect: false }],
          },
        ],
      };

      prismaService.quiz.findUnique.mockResolvedValue(mockQuiz);
      prismaService.result.create.mockImplementation((args: any) => Promise.resolve({ id: 'res-2', ...args.data }));
      prismaService.progress.updateMany.mockResolvedValue({ count: 1 });

      // 1 de 2 correctas = 50% (< 60% passingScore)
      const submission = {
        answers: [
          { questionId: 'q-1', answerId: 'opt-1' },
          { questionId: 'q-2', answerId: 'opt-4' },
        ],
      };

      const res = await quizzesService.submitQuiz('quiz-2', 'user-1', submission);
      expect(res.summary.percentage).toBe(50);
      expect(res.summary.passed).toBe(false);
    });

    it('Caja Blanca (RBAC): debe arrojar ForbiddenException si usuario no admin envía quiz isAdminOnly', async () => {
      prismaService.user.findUnique.mockResolvedValue({ id: 'user-alumno', role: 'alumno' });
      prismaService.quiz.findUnique.mockResolvedValue({
        id: 'quiz-admin-med-01',
        isPublished: true,
        isAdminOnly: true,
        questions: [],
      });

      await expect(
        quizzesService.submitQuiz('quiz-admin-med-01', 'user-alumno', { answers: [] }),
      ).rejects.toThrow(ForbiddenException);
    });
  });
});

