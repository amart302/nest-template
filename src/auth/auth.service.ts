import { createHash, randomUUID } from 'node:crypto';

import {
  BadRequestException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import type {
  AccessTokenPayload,
  AuthUser,
} from '@/common/types/auth-user.types';
import { PrismaService } from '@/prisma/prisma.service';

import type { LoginDto } from './dto/login.dto';
import type { LoginResult } from './types/auth.types';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prismaService: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  private generateAccessToken(payload: AccessTokenPayload): Promise<string> {
    return this.jwtService.signAsync(payload, {
      secret: this.configService.getOrThrow<string>('JWT_ACCESS_SECRET'),
      expiresIn: this.configService.getOrThrow<number>('JWT_ACCESS_EXPIRES_IN'),
    });
  }

  private generateRefreshToken(payload: AccessTokenPayload): Promise<string> {
    return this.jwtService.signAsync(payload, {
      secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
      expiresIn: this.configService.getOrThrow<number>(
        'JWT_REFRESH_EXPIRES_IN',
      ),
      jwtid: randomUUID(),
    });
  }

  async login(dto: LoginDto): Promise<LoginResult> {
    this.logger.log('Login started');

    const { email, password } = dto;

    if (Buffer.byteLength(password, 'utf-8') > 72) {
      this.logger.warn('Login failed: password exceeds 72 bytes');

      throw new BadRequestException('Пароль слишком длинный');
    }

    const user = await this.prismaService.user.findUnique({
      where: { email: email.toLowerCase() },
      select: {
        id: true,
        passwordHash: true,
      },
    });

    if (!user) {
      this.logger.warn('Login failed: user not found');

      throw new UnauthorizedException('Неверный email или пароль');
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      this.logger.warn(`Login failed: invalid password (userId=${user.id})`);

      throw new UnauthorizedException('Неверный email или пароль');
    }

    const payload = { sub: user.id };

    const accessToken = await this.generateAccessToken(payload);
    const refreshToken = await this.generateRefreshToken(payload);

    const { exp } = this.jwtService.decode<{ exp: number }>(refreshToken);
    const refreshExpiresAt = new Date(exp * 1000);

    await this.prismaService.refreshSession.create({
      data: {
        userId: user.id,
        tokenHash: createHash('sha256').update(refreshToken).digest('hex'),
        expiresAt: refreshExpiresAt,
      },
    });

    this.logger.log(`Login completed successfully (userId=${user.id})`);

    return { accessToken, refreshToken, refreshExpiresAt };
  }

  getMe(authUser: AuthUser): AuthUser {
    this.logger.log(
      `Get current user completed successfully (userId=${authUser.id})`,
    );

    return authUser;
  }
}
