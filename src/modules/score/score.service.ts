import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class ScoreService {
  constructor(private prisma: PrismaService) {}

  async findByName(name: string) {
    return await this.prisma.user.findFirst({
      where: { name },
      select: { id: true, name: true, email: true },
    });
  }

  async createOrUpdateScore(
    currentUserId: number,
    value: number,
    name?: string,
    isAdmin = false,
  ) {
    // Check name is provided
    let targetUserId = 0;
    if (name && isAdmin) {
      // Check user exists
      const targetUser = await this.findByName(name);
      targetUserId = targetUser?.id || 0;
    }

    if (isAdmin && (!targetUserId || targetUserId <= 0)) {
      throw new Error('Admin must specify a valid target user ID');
    }
    const userId = isAdmin && targetUserId ? targetUserId : currentUserId;
    // Check user exists
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true },
    });

    if (!user) throw new Error('User not found');

    // Get user's current highest score
    const currentScore = await this.prisma.score.findFirst({
      where: { userId },
      orderBy: { value: 'desc' },
    });

    // If no existing score or new score is higher
    if (!currentScore || value > currentScore.value) {
      // Update existing score if one exists
      if (currentScore) {
        return this.prisma.score.update({
          where: { id: currentScore.id },
          data: { value },
        });
      }
      
      // Create new score if none exists
      return this.prisma.score.create({
        data: {
          value,
          user: { connect: { id: userId } },
        },
      });
    }

    return { updated: false, message: 'New score not higher than existing' };
  }
}
