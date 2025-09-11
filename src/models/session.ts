// Contrato para crear una sesión
export interface CreateSessionInput {
    userId: number;
    device?: string;
    ip?: string;
    refreshJti: string;
    exp: Date;
}