import type { Role } from '@/generated/prisma/enums';

export interface AuthToken {
  accessToken: string;
}

export interface LoginResult extends AuthToken {
  refreshToken: string;
  refreshExpiresAt: Date;
}

export interface CurrentUserData {
  id: string;
  role: Role;
}
