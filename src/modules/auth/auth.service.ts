import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { hash, compare } from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}

  async register(email: string, password: string, name: string, role: string) {
    const exists = await this.prisma.user.findUnique({ where: { email }});
    if (exists) throw new BadRequestException('Email already used');
    const hashed = await hash(password, 10);
    if (role !== 'USER' && role !== 'ADMIN') role = 'USER';
     role = role.toLowerCase();
    const user = await this.prisma.user.create({ data: { email, password: hashed, name, role }});
    const token = this.jwt.sign({ sub: user.id, email: user.email });
    return { accessToken: token };
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email }});
    if (!user) throw new BadRequestException('Invalid credentials');
    const ok = await compare(password, user.password);
    if (!ok) throw new BadRequestException('Invalid credentials');
    const token = this.jwt.sign({ sub: user.id, email: user.email });
    return { accessToken: token };
  }
}
