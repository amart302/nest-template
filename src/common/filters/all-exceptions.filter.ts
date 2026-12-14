import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    if (!(exception instanceof HttpException) || status >= 500) {
      if (exception instanceof Error) {
        this.logger.error('Unhandled exception', exception.stack);
      } else {
        this.logger.error(`Unhandled exception (${String(exception)})`);
      }

      response.status(status).json({
        code: 'INTERNAL_ERROR',
        message: 'Внутренняя ошибка сервера',
      });
      return;
    }

    const body = exception.getResponse();
    let code = `HTTP_${status}`;
    let message: string | string[] = exception.message;

    if (typeof body === 'string') {
      message = body;
    } else if (body !== null) {
      if ('code' in body && typeof body.code === 'string') {
        code = body.code;
      }

      if ('message' in body) {
        if (typeof body.message === 'string') {
          message = body.message;
        } else if (Array.isArray(body.message)) {
          message = body.message.map(String);
        }
      }
    }

    response.status(status).json({ code, message });
  }
}
