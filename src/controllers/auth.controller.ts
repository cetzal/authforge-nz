import { Request, Response } from 'express';
import { AuthService} from '../services/auth/auth.service';
import { ApiResponse } from '../utils/apiResponse';
import AppError from '../errors/AppError';

interface LoginRequest {
  email: string;
  password: string;
}

const AuthUserService = new AuthService();

export const login = async (req: Request<{}, {}, LoginRequest>, res: Response): Promise<Response> => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return ApiResponse.error(res, 'Email y contraseña son requeridos', 400);
    }

    const result = await AuthUserService.login({ email, password });
    await AuthUserService.addRefreshToken(result.user.id, result.tokens.refreshToken);
    
    // Set refresh token in httpOnly cookie
    res.cookie('refreshToken', result.tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return ApiResponse.success(
      res,
      {
        user: result.user,
        accessToken: result.tokens.accessToken,
      },
      'Inicio de sesión exitoso',
      200
    );
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error en el servidor', 500);
  }
};

export const logout = async (req: Request, res: Response): Promise<Response> => {
  try {
    const refreshToken = req.cookies.refreshToken || req.body.refreshToken;
    
    if (!refreshToken) {
      return ApiResponse.success(res, null, 'No había sesión activa.');
    }

     // Elimina el estado de la sesión de la BD
      await AuthUserService.deleteRefreshToken(refreshToken);

      // Limpia la cookie del navegador
      // res.clearCookie('refreshToken', { path: '/api/v1/auth' });


    // Clear refresh token cookie
    res.clearCookie('refreshToken');

    return ApiResponse.success(res, null, 'Sesión cerrada exitosamente', 200);
  } catch (error: any) {
    return ApiResponse.error(res, 'Error al cerrar sesión', 500);
  }
};

export const refresh= async (req: Request, res: Response): Promise<Response> => {
  try {
    const refreshToken = req.cookies.refreshToken || req.body.refreshToken;
    
    if (!refreshToken) {
      return ApiResponse.error(res, 'Token de refresco no proporcionado', 401);
    }

    const storedToken = await AuthUserService.findRefreshToken(refreshToken);
    if (!storedToken) {
      return ApiResponse.error(res, 'No autorizado: Sesión no válida.', 401);
    }


    const tokens = await AuthUserService.refreshAccessToken(refreshToken);
    
    // Set new refresh token in httpOnly cookie
    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return ApiResponse.success(
      res,
      {
        accessToken: tokens.accessToken,
      },
      'Token renovado exitosamente',
      200
    );
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Token inválido', 401);
  }
};