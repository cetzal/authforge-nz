import { Router } from "express";
import * as authController from '../controllers/auth.controller';
import { validate } from '../middlewares/validation.middleware';
import { authValidationRules } from '../middlewares/auth.validation';

const routes = Router();

routes.post('/login', validate(authValidationRules.login), authController.login);
routes.post('/logout', authController.logout);
routes.post('/refresh', authController.refresh);

export default routes;