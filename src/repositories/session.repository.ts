import prisma from "../config/prisma";
import { CreateSessionInput } from "../models/session";


export class SessionRepository {

    /**
     * Busca una sesión por el refreshJti
     * @param refreshJti - El jti del refresh token
     * @returns Session | null
     */
    async findSessionByRefreshJti(refreshJti: string): Promise<any>  {
        return prisma.session.findFirst({
        where: { refreshJti },
        });
    }

    // Crear nuevo session
    async create(sessionData : any): Promise<any> {
        const session = await prisma.session.create({
            data: sessionData,
        });
        return session
    }

    /**
     * Marca una sesión como revocada
     */
    async revoke(refreshJti: string): Promise<any> {
        return prisma.session.update({
        where: { refreshJti },
        data: { revoked: true },
        });
    }
    
    /**
     * Busca una sesión activa por userId
     * @param userId - El ID del usuario
     * @returns Session | null
     */
    async findActiveSessionByUserId(userId: number): Promise<any>{
        return prisma.session.findFirst({
            where: { 
                userId,
                revoked: false,
            },
            orderBy: {
                id: 'desc'
            }
        });
    }
    
    /**
     * Busca cualquier sesión por userId (incluyendo revocadas)
     * @param userId - El ID del usuario
     * @returns Session | null
     */
    async findAnySessionByUserId(userId: number): Promise<any>{
        return prisma.session.findFirst({
            where: { 
                userId,
            },
            orderBy: {
                id: 'desc'
            }
        });
    }
}