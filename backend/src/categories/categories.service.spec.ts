import { Test, TestingModule } from '@nestjs/testing';
import { CategoriesService } from './categories.service';
import { PrismaService } from '../prisma/prisma.service';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { CulturalArea } from '@prisma/client';

describe('CategoriesService (Caja Blanca)', () => {
  let service: CategoriesService;
  let prismaService: any;

  beforeEach(async () => {
    prismaService = {
      category: {
        findMany: jest.fn(),
        findUnique: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CategoriesService,
        {
          provide: PrismaService,
          useValue: prismaService,
        },
      ],
    }).compile();

    service = module.get<CategoriesService>(CategoriesService);
  });

  it('debe estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('create (Caja Blanca - Detección de duplicados)', () => {
    it('debe arrojar ConflictException si ya existe una categoría con el mismo nombre', async () => {
      prismaService.category.findUnique.mockResolvedValue({ id: 'cat-1', name: 'Historia' });

      await expect(
        service.create({
          name: 'Historia',
          area: CulturalArea.historia,
          description: 'Descripción',
        }),
      ).rejects.toThrow(ConflictException);
    });

    it('debe crear la categoría si el nombre está disponible', async () => {
      prismaService.category.findUnique.mockResolvedValue(null);
      prismaService.category.create.mockResolvedValue({
        id: 'cat-new',
        name: 'Nueva Área',
      });

      const res = await service.create({
        name: 'Nueva Área',
        area: CulturalArea.historia,
        description: 'Descripción',
      });

      expect(res.id).toBe('cat-new');
    });
  });

  describe('findAll (Caja Blanca - Privacidad RBAC)', () => {
    it('debe excluir categorías exclusivas de administrador cuando isAdmin es false', async () => {
      prismaService.category.findMany.mockResolvedValue([]);

      await service.findAll(undefined, true, false);

      expect(prismaService.category.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            isActive: true,
            isAdminOnly: false,
          }),
        }),
      );
    });

    it('debe incluir categorías exclusivas cuando isAdmin es true', async () => {
      prismaService.category.findMany.mockResolvedValue([]);

      await service.findAll(undefined, true, true);

      const calls = prismaService.category.findMany.mock.calls[0][0];
      expect(calls.where.isAdminOnly).toBeUndefined();
    });
  });

  describe('findOne (Caja Blanca - Flujo de búsqueda)', () => {
    it('debe arrojar NotFoundException si la categoría no existe', async () => {
      prismaService.category.findUnique.mockResolvedValue(null);

      await expect(service.findOne('cat-404')).rejects.toThrow(NotFoundException);
    });
  });
});
