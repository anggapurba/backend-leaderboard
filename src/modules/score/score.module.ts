import { Module } from '@nestjs/common';
import { PrismaModule } from '../../database/prisma.module';
import { ScoreService } from './score.service';
import { ScoreController } from './score.controller';
import { JwtStrategy } from '../auth/strategies/jwt.strategy';

@Module({
  imports: [PrismaModule],
  providers: [JwtStrategy, ScoreService],
  controllers: [ScoreController],
  exports: [ScoreService],
})
export class ScoreModule {}
