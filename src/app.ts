import express, {Request, Response, NextFunction} from "express";
import compression from "compression";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import errorHandler from "./middlewares/errorHandler";
import routes from './routes'

const app = express();


const allowedOrigins = [process.env.FRONTEND_URL];

// Middlewares

//Permitir tráfico en formato JSON
app.use(compression());
app.use(cors());

app.use(morgan("dev"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// Middleware de error SIEMPRE al final
app.use(errorHandler);

//Definir las rutas de la aplicación

app.use('/api/v1/',routes);




export default app;