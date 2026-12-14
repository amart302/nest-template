import {
  type CallHandler,
  type ExecutionContext,
  Injectable,
  type NestInterceptor,
} from '@nestjs/common';
import type { Response } from 'express';
import { map } from 'rxjs';

import type { AuthToken, LoginResult } from '../types/auth.types';

@Injectable()
export class LoginCookieInterceptor implements NestInterceptor<
  LoginResult,
  AuthToken
> {
  intercept(context: ExecutionContext, next: CallHandler<LoginResult>) {
    const response = context.switchToHttp().getResponse<Response>();

    return next.handle().pipe(
      map(({ accessToken, refreshToken, refreshExpiresAt }) => {
        response.cookie('refreshToken', refreshToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/v1/auth',
          expires: refreshExpiresAt,
        });

        return { accessToken };
      }),
    );
  }
}
