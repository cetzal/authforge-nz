import { Router } from "express";
import * as userController from '../controllers/userController'

const routes = Router();

routes.post('/user', userController.store);

export default routes;