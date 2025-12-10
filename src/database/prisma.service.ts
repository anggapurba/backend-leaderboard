import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    try {
      await this.$connect();
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Connection error:', error.message);
        throw error; // sekarang aman
      }
      throw new Error('Unknown connection error');
    }
  }

  async onModuleDestroy() {
    try {
      await this.$disconnect();
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Disconnection error:', error.message);
      } else {
        console.error('Unknown disconnection error');
      }
    }
  }
}
