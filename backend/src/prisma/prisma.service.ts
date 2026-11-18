// src/prisma/prisma.service.ts

import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  async onModuleInit() {
    try {
      await this.$connect();
      this.logger.log('✅ Conexión con PostgreSQL establecida');
    } catch (err: any) {
      this.logger.error('⚠️ No se pudo conectar a PostgreSQL en onModuleInit: ' + (err?.message || err));
      this.logger.warn('Asegúrate de configurar DATABASE_URL en las variables de entorno de Vercel (ej. Neon/Supabase/Vercel Postgres)');
    }
  }

  async onModuleDestroy() {
    try {
      await this.$disconnect();
    } catch {
      // ignore
    }
  }
}

