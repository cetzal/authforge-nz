import { Request, Response, NextFunction } from "express";
import AppError  from '../errors/AppError';
import logger from "../utils/logger";

function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  _: NextFunction
) {
  if (err instanceof AppError) {
    logger.warn(`[${req.method}] ${req.url} -> ${err.message}`);
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
    });
  }

  logger.error(`[${req.method}] ${req.url} - ${err.stack}`);
  return res.status(500).json({
    success: false,
    error: "Internal server error",
  });
}

export default errorHandler;