import jwt, { SignOptions } from 'jsonwebtoken';
import { User } from '../types/user.types';
import { AccessTokenPayload, RefreshTokenPayload } from '../types/tokens'


// Generate access token
export const generateAccessToken = (user: User): string => {
  const payload: AccessTokenPayload = {
    userId: user.id,
    email: user.email,
  };

  const secret = process.env.JWT_ACCESS_SECRET || 'access_secret_key';
  const expiresIn = process.env.JWT_ACCESS_EXPIRES_IN || '15m';

  return jwt.sign(payload, secret, { expiresIn } as SignOptions);
};

// Generate refresh token
export const generateRefreshToken = (user: User): string => {
  const payload: RefreshTokenPayload = {
    userId: user.id,
    email: user.email,
    jti: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
  };

  const secret = process.env.JWT_REFRESH_SECRET || 'refresh_secret_key';
  const expiresIn = process.env.JWT_REFRESH_EXPIRES_IN || '7d';

  return jwt.sign(payload, secret, { expiresIn } as SignOptions);
};

// Verify access token
export const verifyAccessToken = (token: string): AccessTokenPayload => {
  const secret = process.env.JWT_ACCESS_SECRET || 'access_secret_key';
  return jwt.verify(token, secret) as AccessTokenPayload;
};

// Verify refresh token
export const verifyRefreshToken = (token: string): RefreshTokenPayload => {
  const secret = process.env.JWT_REFRESH_SECRET || 'refresh_secret_key';
  return jwt.verify(token, secret) as RefreshTokenPayload;
};

export type { AccessTokenPayload, RefreshTokenPayload };