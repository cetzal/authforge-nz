import { Router } from "express";
import * as userController from '../controllers/user.controller'
import { authenticate } from '../middlewares/auth.middleware';
import { validate, userValidationRules } from '../middlewares/validation.middleware';
import { authorize } from '../middlewares/authorize.middleware'

const routes = Router();

routes.post('/users', authenticate, authorize('users.create'), validate(userValidationRules.create), userController.store);
routes.get('/users', authenticate, userController.index);
routes.get('/users/:id', authenticate, userController.show);
routes.put('/users/:id', authenticate, validate(userValidationRules.update), userController.update);
routes.delete('/users/:id', authenticate, userController.destroy);

export default routes;