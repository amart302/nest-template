export interface AuthToken {
  accessToken: string;
}

export interface LoginResult extends AuthToken {
  refreshToken: string;
  refreshExpiresAt: Date;
}
