// Define token payloads
export interface AccessTokenPayload {
  userId: number;
  email: string;
}

export interface RefreshTokenPayload {
  userId: number;
  email: string;
  jti: string; // JWT ID for refresh token revocation
}