import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { Auth } from '@/common/decorators/auth.decorator';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import type { AuthUser } from '@/common/types/auth-user.types';

import { AuthService } from './auth.service';
import { ApiGetAuthUser, ApiLoginUser } from './docs/auth.swagger';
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

  @Get('me')
  @Auth()
  @ApiGetAuthUser()
  getMe(@CurrentUser() authUser: AuthUser) {
    return this.authService.getMe(authUser);
  }
}
