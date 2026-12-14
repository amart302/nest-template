import { registerAs } from '@nestjs/config';

export const accessJwtConfig = registerAs('jwtAccess', () => ({
  secret: process.env.JWT_ACCESS_SECRET!,
  expiresIn: Number(process.env.JWT_ACCESS_EXPIRES_IN),
}));

export const refreshJwtConfig = registerAs('jwtRefresh', () => ({
  secret: process.env.JWT_REFRESH_SECRET!,
  expiresIn: Number(process.env.JWT_REFRESH_EXPIRES_IN),
}));
