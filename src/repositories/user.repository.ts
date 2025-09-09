import prisma from '../config/prisma';
import { User, CreateUserInput } from '../models/user'
// import { Prisma as client, User} from '@prisma/client'; // Tipos generados por Prisma

export const userRepository = {
  // Encontrar usuario por ID
  findById: async (id: number): Promise<User | null> => {
    return await prisma.user.findUnique({
      where: { id },
    });
  },

  // Encontrar usuario por email
  findByEmail: async (email: string): Promise<User | null> => {
    return await prisma.user.findUnique({
      where: { email },
    });
  },

  // Crear nuevo usuario
  create: async (userData: CreateUserInput): Promise<User> => {
    return await prisma.user.create({
      data: userData,
    });
  },

  // Actualizar usuario
  update: async (id: number, userData: Omit<Partial<User>, "id">): Promise<User> => {
    return await prisma.user.update({
      where: { id },
      data: userData,
    });
  },

  // Eliminar usuario
  delete: async (id: number): Promise<User> => {
    return await prisma.user.delete({
      where: { id },
    });
  },
  
  // Listar todos los usuarios
  findAll: async (): Promise<User[]> => {
    return await prisma.user.findMany();
  }
};