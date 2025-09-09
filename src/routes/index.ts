import { Router } from "express";

import home from './home'
import userRoutes from './userRoutes'

const routes = Router();

routes.use(home);
routes.use(userRoutes)

export default routes;