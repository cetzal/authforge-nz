import { Router } from "express";

import home from './home'
import userRoutes from './user.routes'
import authRoutes from './auth.routes'


const routes = Router();

routes.use(home);
routes.use('/auth', authRoutes);
routes.use(userRoutes);

export default routes;