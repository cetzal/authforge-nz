import { Request, Response, NextFunction } from 'express';
import AppError from '../errors/AppError';

interface RolePermissions {
  [role: string]: string[];
}

// Define permissions for each role
const rolePermissions: RolePermissions = {
  'admin': ['read', 'write', 'delete', 'manage_users'],
  'user': ['read'],
  'editor': ['read', 'write'],
};

export const authorize = (...allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      // Check if user is authenticated
      if (!req.user) {
        throw new AppError('Usuario no autenticado', 401);
      }

      // For now, we'll implement a simple role check
      // In a more complete implementation, we would check the user's actual roles from the database
      const userRole = 'user'; // This would come from the user object in a real implementation
      
      if (allowedRoles.includes(userRole)) {
        next();
      } else {
        throw new AppError('Acceso denegado. No tienes permisos suficientes.', 403);
      }
    } catch (error) {
      next(error);
    }
  };
};