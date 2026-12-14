import { Controller, Get, Version, VERSION_NEUTRAL } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import { AppService } from './app.service';

@Controller()
@ApiTags('Health')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('health')
  @Version(VERSION_NEUTRAL)
  @ApiOperation({ summary: 'Проверка доступности API' })
  @ApiOkResponse({
    description: 'API доступен. Подключение к базе данных не проверяется.',
    schema: {
      example: {
        status: 'Server is running',
      },
    },
  })
  healthCheck() {
    return this.appService.healthCheck();
  }
}
