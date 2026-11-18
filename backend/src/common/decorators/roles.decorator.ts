// src/common/decorators/roles.decorator.ts
// Decorador para especificar qué roles pueden acceder a un endpoint

import { SetMetadata } from '@nestjs/common';
import { Role } from '@prisma/client';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);

