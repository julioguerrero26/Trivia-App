import { Test, TestingModule } from '@nestjs/testing';
import { LessonsService } from './lessons.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';
import { CulturalArea, DifficultyLevel } from '@prisma/client';

describe('LessonsService (Caja Blanca)', () => {
  let service: LessonsService;
  let prismaService: any;

  beforeEach(async () => {
    prismaService = {
      lesson: {
        findMany: jest.fn(),
        findUnique: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
        count: jest.fn(),
      },
      category: {
        findUnique: jest.fn(),
      },
      progress: {
        updateMany: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LessonsService,
        {
          provide: PrismaService,
          useValue: prismaService,
        },
      ],
    }).compile();

    service = module.get<LessonsService>(LessonsService);
  });

  it('debe estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('create (Caja Blanca - Ramas de validación)', () => {
    it('debe arrojar NotFoundException si la categoría asignada no existe', async () => {
      prismaService.category.findUnique.mockResolvedValue(null);

      await expect(
        service.create({
          title: 'Lección de prueba',
          content: 'Contenido extenso',
          area: CulturalArea.historia,
          difficulty: DifficultyLevel.basico,
          categoryId: 'non-existent-cat',
        }),
      ).rejects.toThrow(NotFoundException);
    });

    it('debe persistir y retornar la lección cuando la categoría existe', async () => {
      prismaService.category.findUnique.mockResolvedValue({ id: 'cat-1', name: 'Historia' });
      prismaService.lesson.create.mockResolvedValue({
        id: 'lesson-1',
        title: 'Lección de prueba',
        categoryId: 'cat-1',
      });

      const result = await service.create({
        title: 'Lección de prueba',
        content: 'Contenido extenso',
        area: CulturalArea.historia,
        difficulty: DifficultyLevel.basico,
        categoryId: 'cat-1',
      });

      expect(result.id).toBe('lesson-1');
      expect(prismaService.lesson.create).toHaveBeenCalled();
    });
  });

  describe('findAll (Caja Blanca - Filtros de RBAC)', () => {
    it('debe ocultar lecciones de administrador si isAdmin es false', async () => {
      prismaService.lesson.findMany.mockResolvedValue([]);
      prismaService.lesson.count.mockResolvedValue(0);

      await service.findAll({ isAdmin: false });

      expect(prismaService.lesson.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({ isAdminOnly: false }),
        }),
      );
    });

    it('debe permitir lecciones de administrador si isAdmin es true', async () => {
      prismaService.lesson.findMany.mockResolvedValue([]);
      prismaService.lesson.count.mockResolvedValue(0);

      await service.findAll({ isAdmin: true });

      const calls = prismaService.lesson.findMany.mock.calls[0][0];
      expect(calls.where.isAdminOnly).toBeUndefined();
    });
  });

  describe('markAsRead (Caja Blanca - Regla de negocio de puntaje)', () => {
    it('debe sumar exactamente 5 puntos al progreso del usuario', async () => {
      prismaService.lesson.findUnique.mockResolvedValue({ id: 'lesson-1', title: 'Test' });
      prismaService.progress.updateMany.mockResolvedValue({ count: 1 });

      const res = await service.markAsRead('lesson-1', 'user-123');

      expect(res.pointsEarned).toBe(5);
      expect(prismaService.progress.updateMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { userId: 'user-123' },
          data: expect.objectContaining({
            lessonsRead: { increment: 1 },
            totalPoints: { increment: 5 },
          }),
        }),
      );
    });
  });
});
