import prisma from "../config/prisma";
import { CreateSessionInput } from "../models/session";


export const sessionRepository = {

    /**
     * Busca una sesión por el refreshJti
     * @param refreshJti - El jti del refresh token
     * @returns Session | null
     */
    findSessionByRefreshJti: async (refreshJti: string): Promise<any> => {
        return prisma.session.findFirst({
        where: { refreshJti },
        });
    },

    // Crear nuevo session
    create: async (sessionData : CreateSessionInput): Promise<any> => {
        const session = await prisma.session.create({
            data: sessionData,
        });
        return session
    },

    /**
     * Marca una sesión como revocada
     */
    revoke: async (refreshJti: string): Promise<any> => {
        return prisma.session.update({
        where: { refreshJti },
        data: { revoked: true },
        });
    },
    
    /**
     * Busca una sesión activa por userId
     * @param userId - El ID del usuario
     * @returns Session | null
     */
    findActiveSessionByUserId: async (userId: number): Promise<any> => {
        return prisma.session.findFirst({
            where: { 
                userId,
                revoked: false,
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
    },
    
    /**
     * Busca cualquier sesión por userId (incluyendo revocadas)
     * @param userId - El ID del usuario
     * @returns Session | null
     */
    findAnySessionByUserId: async (userId: number): Promise<any> => {
        return prisma.session.findFirst({
            where: { 
                userId,
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
    },
}