import { Controller, Get, UseGuards, Req, Param } from '@nestjs/common';
import { UserService } from './user.service';
import { AuthGuard } from '@nestjs/passport';
import { JwtUser } from './interfaces/jwt-user.interface';

@Controller('users')
export class UserController {
  constructor(private users: UserService) {}

  @UseGuards(AuthGuard('jwt'))
  @Get('me')
  me(@Req() req: Request & { user: JwtUser }) {
    return this.users.findById(req.user?.id || req.user?.sub || 0);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.users.findById(id);
  }
}
