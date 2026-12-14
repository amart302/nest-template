import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { authTokenExample, authUserExample } from './auth.examples';

export function ApiLoginUser(): ReturnType<typeof applyDecorators> {
  return applyDecorators(
    ApiOperation({ summary: 'Авторизация пользователя' }),
    ApiOkResponse({
      description: 'Вход в систему выполнен успешно',
      schema: {
        example: authTokenExample,
      },
    }),
    ApiBadRequestResponse({
      description: 'Ошибка валидации входных данных',
      schema: {
        example: {
          code: 'HTTP_400',
          message: ['Email обязателен'],
        },
      },
    }),
    ApiUnauthorizedResponse({
      description: 'Неверный email или пароль',
      schema: {
        example: {
          code: 'HTTP_401',
          message: 'Неверный email или пароль',
        },
      },
    }),
  );
}

export function ApiGetAuthUser(): ReturnType<typeof applyDecorators> {
  return applyDecorators(
    ApiOperation({ summary: 'Получение данных пользователя' }),
    ApiOkResponse({
      description: 'Данные пользователя получены',
      schema: {
        example: authUserExample,
      },
    }),
  );
}
