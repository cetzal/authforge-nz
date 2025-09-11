import { User as PrismaUser } from '@prisma/client';

export interface User {
    id: number;
    email: string;
    password: string;
    nombre: string;
    status: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateUserInput {
  email: string;
  password: string;
  nombre: string;
  status: boolean;
}