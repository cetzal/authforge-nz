import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/jwt';
import AppError from '../errors/AppError';
import { userRepository } from '../repositories/user.repository';

declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

export const authenticate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      throw new AppError('Token de acceso no proporcionado', 401);
    }

    // Verify token
    const decoded = verifyAccessToken(token);
    
    // Check if user exists
    const user = await userRepository.findById(decoded.userId);
    if (!user) {
      throw new AppError('Usuario no encontrado', 401);
    }

    // Check if user is active
    if (!user.status) {
      throw new AppError('Usuario inactivo', 401);
    }

    // Attach user to request
    req.user = user;
    
    next();
  } catch (error) {
    if (error instanceof AppError) {
      next(error);
    } else {
      next(new AppError('Token inválido', 401));
    }
  }
};