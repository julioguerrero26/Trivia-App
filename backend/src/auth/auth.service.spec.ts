import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';

describe('AuthService', () => {
  let authService: AuthService;
  let prismaService: any;
  let jwtService: any;

  beforeEach(async () => {
    prismaService = {
      user: {
        findUnique: jest.fn(),
        create: jest.fn(),
      },
      progress: {
        create: jest.fn(),
      },
    };

    jwtService = {
      sign: jest.fn().mockReturnValue('mocked_jwt_token'),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: {},
        },
        {
          provide: JwtService,
          useValue: jwtService,
        },
        {
          provide: PrismaService,
          useValue: prismaService,
        },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(authService).toBeDefined();
  });

  describe('validateUser', () => {
    it('debe arrojar UnauthorizedException si el usuario no existe', async () => {
      prismaService.user.findUnique.mockResolvedValue(null);

      await expect(
        authService.validateUser('inexistente@correo.com', '12345678'),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('debe validar credenciales correctamente con hash bcrypt', async () => {
      const plainPassword = 'Password123!';
      const hashedPassword = await bcrypt.hash(plainPassword, 10);

      prismaService.user.findUnique.mockResolvedValue({
        id: 'user-uuid-1',
        email: 'test@triviaapp.com',
        username: 'testuser',
        password: hashedPassword,
        isActive: true,
        role: 'alumno',
      });

      const user = await authService.validateUser(
        'test@triviaapp.com',
        plainPassword,
      );

      expect(user).toBeDefined();
      expect(user.email).toBe('test@triviaapp.com');
      expect((user as any).password).toBeUndefined();
    });
  });

  describe('login', () => {
    it('debe retornar accessToken y datos seguros del usuario', async () => {
      const mockUser = {
        id: 'uuid-123',
        email: 'alumno@triviaapp.com',
        username: 'alumno01',
        firstName: 'Juan',
        lastName: 'Pérez',
        role: 'alumno',
        avatarUrl: null,
      };

      const result = await authService.login(mockUser);

      expect(result).toHaveProperty('accessToken', 'mocked_jwt_token');
      expect(result).toHaveProperty('user');
      expect(result.user.email).toBe('alumno@triviaapp.com');
    });
  });
});

