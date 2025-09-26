import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken, AccessTokenPayload } from '../utils/jwt';
import AppError from '../errors/AppError';
import { UserRepository } from '../repositories/user.repository';
import { AuthService } from '../services/auth/auth.service';
import { ApiResponse } from '../utils/apiResponse';

// import jwt from 'jsonwebtoken';

declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

export const authenticate = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    const userRepo = new UserRepository();
    const authService = new AuthService()
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('Acceso denegado.', 401);
    }
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      throw new AppError('Token de acceso no proporcionado', 401);
    }

    // Verify token and get payload
    // const secret = process.env.JWT_ACCESS_SECRET || 'access_secret_key';
    // const decoded = jwt.verify(token, secret) as AccessTokenPayload & { iat: number };
    const decoded = verifyAccessToken(token) as AccessTokenPayload & { iat: number };
    
    // Check if user exists
    const user = await userRepo.findById(decoded.userId);
    if (!user) {
      throw new AppError('Usuario no encontrado', 401);
    }

    // Check if user is active
    if (!user.status) {
      throw new AppError('Usuario inactivo', 401);
    }

    // Check if token is valid for the current session (OAuth 2.0 approach)
    const tokenIssuedAt = new Date(decoded.iat * 1000);
    const isTokenValidForSession = await authService.validateAccessTokenForSession(decoded.userId, tokenIssuedAt);
    
    if (!isTokenValidForSession) {
      throw new AppError('Token de acceso revocado', 401);
    }

    // Attach user to request
    req.user = user;
    
    next();
  } catch (error) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, 401);
    } else {
      return ApiResponse.error(res, 'Token inválido o expirado.', 401);
    }
  }
};