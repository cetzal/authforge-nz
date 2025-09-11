import { body } from 'express-validator';

export const authValidationRules = {
  login: [
    body('email').isEmail().withMessage('Debe ser un email válido'),
    body('email').normalizeEmail(),
    body('password').notEmpty().withMessage('La contraseña es requerida'),
  ],
};