import { userRepository } from '../../repositories/user.repository';
import { sessionRepository } from '../../repositories/session.repository';
import AppError from '../../errors/AppError';
import { User } from '../../types/user.types';
import { hash_compare } from '../../utils/hash';
import { generateAccessToken, generateRefreshToken } from '../../utils/jwt';
import { RefreshTokenPayload } from '../../types/tokens';
import jwt, { JwtPayload } from 'jsonwebtoken';

interface LoginCredentials {
  email: string;
  password: string;
}

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export const login = async (credentials: LoginCredentials): Promise<{ user: Omit<User, 'password'>; tokens: AuthTokens }> => {
  // Find user by email
  const user = await userRepository.findByEmail(credentials.email);
  if (!user) {
    throw new AppError('Credenciales inválidas', 401);
  }

  // Check if user is active
  if (!user.status) {
    throw new AppError('Usuario inactivo', 401);
  }

  // Verify password
  const isPasswordValid = await hash_compare(credentials.password, user.password);
  if (!isPasswordValid) {
    throw new AppError('Credenciales inválidas', 401);
  }

  // Remove password from user object
  const { password, ...userWithoutPassword } = user;

  // Generate tokens
  const accessToken = generateAccessToken(userWithoutPassword);
  const refreshToken = generateRefreshToken(userWithoutPassword);

  return {
    user: userWithoutPassword,
    tokens: {
      accessToken,
      refreshToken,
    },
  };
};

export const logout = async (refreshToken: string): Promise<void> => {
  // In a more complete implementation, we would add the refresh token to a blacklist
  // For now, we'll just return a resolved promise
  return Promise.resolve();
};

export const refreshAccessToken = async (refreshToken: string): Promise<AuthTokens> => {
  try {
    // Verify refresh token
    const payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET || 'refresh_secret_key') as { userId: number; email: string };

    // Find user
    const user = await userRepository.findById(payload.userId);
    if (!user) {
      throw new AppError('Usuario no encontrado', 404);
    }

    // Check if user is active
    if (!user.status) {
      throw new AppError('Usuario inactivo', 401);
    }

    // Remove password from user object
    const { password, ...userWithoutPassword } = user;

    // Generate new tokens
    const newAccessToken = generateAccessToken(userWithoutPassword);
    const newRefreshToken = generateRefreshToken(userWithoutPassword);

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  } catch (error) {
    throw new AppError('Token inválido', 401);
  }
};

/**
 * Guarda el estado de la sesión (el Refresh Token) en la base de datos.
 */
export const addRefreshToken = async(userId: number, token: string): Promise<void> => {
    const secret = process.env.JWT_REFRESH_SECRET || "refresh_secret_key";

    // Verificar la firma del refresh token
    const { jti, exp } = jwt.verify(token, secret) as RefreshTokenPayload & { exp: number};

    if (!jti || !exp) {
      throw new Error("Invalid refresh token payload");
    }
   
    const sessionData = {
        userId: userId,
        refreshJti: jti,
        exp: new Date(exp * 1000),
        device: "Chrome Desktop",
        ip: '127.0.0.1',
    };
    await sessionRepository.create(sessionData);
};


/**
 * Busca una sesión activa por su Refresh Token.
 */
export const findRefreshToken = async(token: string) =>{
    const secret = process.env.JWT_REFRESH_SECRET || "refresh_secret_key";

    // Verificar la firma del refresh token
    const { jti, exp } = jwt.verify(token, secret) as RefreshTokenPayload & { exp: number};

    if (!jti || !exp) {
      throw new Error("Invalid refresh token payload");
    }

    return sessionRepository.findSessionByRefreshJti(jti);
  }

/**
 * Destruye una sesión eliminando su Refresh Token de la base de datos.
 * Esta es la operación de logout stateful.
 */
export const deleteRefreshToken = async(token: string): Promise<void> => {
    const secret = process.env.JWT_REFRESH_SECRET || "refresh_secret_key";

    // Verificar la firma del refresh token
    const { jti, exp } = jwt.verify(token, secret) as RefreshTokenPayload & { exp: number};

    if (!jti || !exp) {
      throw new Error("Invalid refresh token payload");
    }

    return sessionRepository.revoke(jti);
}