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
}