// src/common/decorators/public.decorator.ts
// Marca un endpoint como público (no requiere JWT)

import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

