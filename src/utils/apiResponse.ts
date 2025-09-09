import { Response } from 'express';

export class ApiResponse {
  static success<T>(res: Response, data: T, message: string = 'Operación exitosa.', statusCode: number = 200) {
    return res.status(statusCode).json({ success: true, message, data, errors: null });
  }

  static error(res: Response, message: string = 'Ocurrió un error.', statusCode: number = 500, errors: any[] | null = null) {
    return res.status(statusCode).json({ success: false, message, data: null, errors });
  }
}
