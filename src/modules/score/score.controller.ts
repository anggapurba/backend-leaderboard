import { Controller, Post, UseGuards, Req, Body } from '@nestjs/common';
import { ScoreService } from './score.service';
import { AuthGuard } from '@nestjs/passport';
import { JwtUser } from './interfaces/jwt-user.interface';
import { Throttle } from '@nestjs/throttler';

@Controller('scores')
@Throttle({ default: { limit: 10, ttl: 60 } })
export class ScoreController {
  constructor(private scores: ScoreService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post('')
  createScore(
    @Req() req: Request & { user: JwtUser },
    @Body() { value }: { value: number },
  ) {
    return this.scores.createOrUpdateScore(
      req.user?.id || req.user?.sub || 0, 
      value,
      req.user?.name,
      req.user?.role === 'admin',
    );
  }
}
