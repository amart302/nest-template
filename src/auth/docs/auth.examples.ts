import type { AuthUser } from '@/common/types/auth-user.types';

import type { AuthToken } from '../types/auth.types';

export const authTokenExample: AuthToken = {
  accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
};

export const authUserExample: AuthUser = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  role: 'USER',
};
