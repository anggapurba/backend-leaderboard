import { Module } from '@nestjs/common';
import { PrismaModule } from '../../database/prisma.module';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { JwtStrategy } from '../auth/strategies/jwt.strategy';

@Module({
  imports: [PrismaModule],
  providers: [JwtStrategy, UserService],
  controllers: [UserController],
  exports: [UserService],
})
export class UserModule {}
