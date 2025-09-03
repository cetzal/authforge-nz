import { Router, Request, Response } from "express";

const routes = Router();

routes.get("/", (req: Request, res: Response) => {
  res.send("Bienvenido a la API"); // respuesta simple
});

export default routes;
