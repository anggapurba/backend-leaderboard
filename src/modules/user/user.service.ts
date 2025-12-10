import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async findById(id: number) {
    return await this.prisma.user.findUnique({
      where: { id },
      select: { id: true, email: true, createdAt: true },
    });
  }

  async findByName(name: string) {
    return await this.prisma.user.findFirst({
      where: { name },
      select: { id: true, name: true, email: true },
    });
  }
}
