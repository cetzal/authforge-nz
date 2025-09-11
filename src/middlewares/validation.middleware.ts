import { Request, Response, NextFunction } from 'express';
import { validationResult, ValidationChain, body, param } from 'express-validator';
import { ApiResponse } from '../utils/apiResponse';

// Middleware to check for validation errors
export const validate = (validations: ValidationChain[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    await Promise.all(validations.map(validation => validation.run(req)));

    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    const formattedErrors = errors.array().map(error => ({
      field: (error as any).param,
      message: error.msg,
    }));

    return ApiResponse.error(res, 'Errores de validación', 400, formattedErrors);
  };
};

// Common validation rules
export const userValidationRules = {
  create: [
    body('email').isEmail().withMessage('Debe ser un email válido'),
    body('email').normalizeEmail(),
    body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
    body('nombre').notEmpty().withMessage('El nombre es requerido'),
    body('status').isBoolean().withMessage('El estado debe ser booleano'),
  ],
  
  login: [
    body('email').isEmail().withMessage('Debe ser un email válido'),
    body('password').notEmpty().withMessage('La contraseña es requerida'),
  ],
  
  update: [
    param('id').isInt().withMessage('ID debe ser un número entero'),
    body('email').optional().isEmail().withMessage('Debe ser un email válido'),
    body('nombre').optional().notEmpty().withMessage('El nombre no puede estar vacío'),
    body('status').optional().isBoolean().withMessage('El estado debe ser booleano'),
  ],
};