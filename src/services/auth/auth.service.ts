import { UserRepository } from '../../repositories/user.repository';
import { SessionRepository } from '../../repositories/session.repository';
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

export class AuthService {
  private userRepository: UserRepository;
  private sessionRepository: SessionRepository;

  constructor() {
    this.userRepository = new UserRepository();
    this.sessionRepository = new SessionRepository();
  }

  // Iniciar sesión
  async login(
    credentials: LoginCredentials
  ): Promise<{ user: Omit<User, "password">; tokens: AuthTokens }> {
    const user = await this.userRepository.findByEmail(credentials.email);
    if (!user) throw new AppError("Credenciales inválidas", 401);

    if (!user.status) throw new AppError("Usuario inactivo", 401);

    const isPasswordValid = await hash_compare(
      credentials.password,
      user.password
    );
    if (!isPasswordValid) throw new AppError("Credenciales inválidas", 401);

    const { password, ...userWithoutPassword } = user;

    const accessToken = generateAccessToken(userWithoutPassword);
    const refreshToken = generateRefreshToken(userWithoutPassword);

    return {
      user: userWithoutPassword,
      tokens: { accessToken, refreshToken },
    };
  }

  // Cerrar sesión (revocar refresh token)
  async logout(refreshToken: string): Promise<void> {
    try {
      const secret = process.env.JWT_REFRESH_SECRET || "refresh_secret_key";
      const { jti } = jwt.verify(refreshToken, secret) as RefreshTokenPayload;

      if (!jti) throw new Error("Invalid refresh token payload");

      await this.sessionRepository.revoke(jti);
    } catch (error) {
      console.log("Error revoking refresh token:", error);
    }
  }

  // Refrescar Access Token
  async refreshAccessToken(refreshToken: string): Promise<AuthTokens> {
    try {
      const payload = jwt.verify(
        refreshToken,
        process.env.JWT_REFRESH_SECRET || "refresh_secret_key"
      ) as { userId: number; email: string; jti?: string };

      const user = await this.userRepository.findById(payload.userId);
      if (!user) throw new AppError("Usuario no encontrado", 404);
      if (!user.status) throw new AppError("Usuario inactivo", 401);

      const storedSession = await this.sessionRepository.findSessionByRefreshJti(
        (payload as any).jti
      );
      if (!storedSession || storedSession.revoked) {
        throw new AppError("Sesión inválida o revocada", 401);
      }

      const { password, ...userWithoutPassword } = user;

      const newAccessToken = generateAccessToken(userWithoutPassword);
      const newRefreshToken = generateRefreshToken(userWithoutPassword);

      return { accessToken: newAccessToken, refreshToken: newRefreshToken };
    } catch {
      throw new AppError("Token inválido", 401);
    }
  }

  // Guardar Refresh Token en DB
  async addRefreshToken(userId: number, token: string): Promise<void> {
    const secret = process.env.JWT_REFRESH_SECRET || "refresh_secret_key";
    const { jti, exp } = jwt.verify(token, secret) as RefreshTokenPayload & {
      exp: number;
    };

    if (!jti || !exp) throw new Error("Invalid refresh token payload");

    const sessionData = {
      userId,
      refreshJti: jti,
      exp: new Date(exp * 1000),
      device: "Chrome Desktop",
      ip: "127.0.0.1",
    };

    await this.sessionRepository.create(sessionData);
  }

  // Buscar Refresh Token
  async findRefreshToken(token: string) {
    const secret = process.env.JWT_REFRESH_SECRET || "refresh_secret_key";
    const { jti, exp } = jwt.verify(token, secret) as RefreshTokenPayload & {
      exp: number;
    };

    if (!jti || !exp) throw new Error("Invalid refresh token payload");

    return this.sessionRepository.findSessionByRefreshJti(jti);
  }

  // Eliminar Refresh Token (logout stateful)
  async deleteRefreshToken(token: string): Promise<void> {
    const secret = process.env.JWT_REFRESH_SECRET || "refresh_secret_key";
    const { jti, exp } = jwt.verify(token, secret) as RefreshTokenPayload & {
      exp: number;
    };

    if (!jti || !exp) throw new Error("Invalid refresh token payload");

    await this.sessionRepository.revoke(jti);
  }

  // Validar un access token contra la sesión
  async validateAccessTokenForSession(
    userId: number,
    tokenIssuedAt: Date
  ): Promise<boolean> {
    try {
      const latestSession =
        await this.sessionRepository.findAnySessionByUserId(userId);

      if (!latestSession) return false;

      if (latestSession.revoked && tokenIssuedAt < latestSession.createdAt) {
        return false;
      }

      return true;
    } catch (error) {
      console.error("Error validating access token for session:", error);
      return false;
    }
  }
}