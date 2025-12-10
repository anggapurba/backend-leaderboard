import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterRequest } from './interfaces/jwt-auth.interface';
import { Request } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('register')
  register(@Body() body: Request & RegisterRequest) {
    return this.auth.register(body.email, body.password, body.name, body.role);
  }

  @Post('login')
  login(@Body() body: Request & RegisterRequest) {
    return this.auth.login(body.email, body.password);
  }
}
