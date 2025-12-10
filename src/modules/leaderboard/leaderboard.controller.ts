import { Controller, Get, UseGuards, Req, Param } from '@nestjs/common';
import { LeaderboardService } from './leaderboard.service';
import { AuthGuard } from '@nestjs/passport';
import { JwtUser } from './interfaces/jwt-user.interface';

@Controller('leaderboard')
export class LeaderboardController {
  constructor(private leaderboard: LeaderboardService) {}

  @UseGuards(AuthGuard('jwt'))
  @Get('')
  findTopScores() {
    return this.leaderboard.getTopScores(10);
  }
}
