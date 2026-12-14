import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { AuthService } from './auth.service';
import { ApiLoginUser } from './docs/auth.swagger';
import { LoginDto } from './dto/login.dto';
import { LoginCookieInterceptor } from './interceptors/login-cookie.interceptor';
import type { LoginResult } from './types/auth.types';
@Controller('auth')
@ApiTags('Auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @UseInterceptors(LoginCookieInterceptor)
  @ApiLoginUser()
  login(@Body() dto: LoginDto): Promise<LoginResult> {
    return this.authService.login(dto);
  }
}
