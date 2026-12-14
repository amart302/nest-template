import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

import { accessJwtConfig, refreshJwtConfig } from '../config/jwt.config';

@Global()
@Module({
  imports: [
    JwtModule.register({}),
    ConfigModule.forFeature(accessJwtConfig),
    ConfigModule.forFeature(refreshJwtConfig),
  ],
  exports: [JwtModule, ConfigModule],
})
export class JwtAuthModule {}
