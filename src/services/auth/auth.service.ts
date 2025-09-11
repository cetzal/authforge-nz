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
  try {
    const secret = process.env.JWT_REFRESH_SECRET || "refresh_secret_key";

    // Verificar la firma del refresh token
    const { jti } = jwt.verify(refreshToken, secret) as RefreshTokenPayload;

    if (!jti) {
      throw new Error("Invalid refresh token payload");
    }

    // Revocar el refresh token en la base de datos
    await sessionRepository.revoke(jti);
  } catch (error) {
    // Si hay un error al verificar el token, simplemente lo ignoramos
    // ya que el usuario quiere cerrar sesión de todas formas
    console.log("Error revoking refresh token:", error);
  }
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

    // Check if refresh token is still valid (not revoked)
    const storedSession = await sessionRepository.findSessionByRefreshJti((payload as any).jti);
    if (!storedSession || storedSession.revoked) {
      throw new AppError('Sesión inválida o revocada', 401);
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

/**
 * Verifica si un access token es válido para una sesión activa
 * Esta es la implementación OAuth 2.0 correcta
 */
export const validateAccessTokenForSession = async (userId: number, tokenIssuedAt: Date): Promise<boolean> => {
  try {
    // Buscar la sesión más reciente del usuario
    const latestSession = await sessionRepository.findAnySessionByUserId(userId);
    
    // Si no hay sesión, el token no es válido
    if (!latestSession) {
      return false;
    }
    
    // Si la sesión está revocada y el token fue emitido antes de la revocación
    if (latestSession.revoked && tokenIssuedAt < latestSession.createdAt) {
      return false;
    }
    
    // Si llegamos aquí, el token es válido
    return true;
  } catch (error) {
    console.error("Error validating access token for session:", error);
    return false;
  }
}