import prisma from '../config/prisma';
import { User as PrismaUser } from '@prisma/client';
import { User, CreateUserInput } from '../models/user'

// Helper function to convert Prisma User to our User type
const toUser = (prismaUser: PrismaUser): User => {
  return {
    id: prismaUser.id,
    email: prismaUser.email,
    password: prismaUser.password,
    nombre: prismaUser.nombre,
    status: prismaUser.status,
    createdAt: prismaUser.createdAt,
    updatedAt: prismaUser.updatedAt,
  };
};

export const userRepository = {
  // Encontrar usuario por ID
  findById: async (id: number): Promise<User | null> => {
    const user = await prisma.user.findUnique({
      where: { id },
    });
    return user ? toUser(user) : null;
  },

  // Encontrar usuario por email
  findByEmail: async (email: string): Promise<User | null> => {
    const user = await prisma.user.findUnique({
      where: { email },
    });
    return user ? toUser(user) : null;
  },

  // Crear nuevo usuario
  create: async (userData: CreateUserInput): Promise<User> => {
    const user = await prisma.user.create({
      data: userData,
    });
    return toUser(user);
  },

  // Actualizar usuario
  update: async (id: number, userData: Omit<Partial<CreateUserInput>, "id">): Promise<User> => {
    const user = await prisma.user.update({
      where: { id },
      data: userData,
    });
    return toUser(user);
  },

  // Eliminar usuario
  delete: async (id: number): Promise<User> => {
    const user = await prisma.user.delete({
      where: { id },
    });
    return toUser(user);
  },
  
  // Listar todos los usuarios
  findAll: async (): Promise<User[]> => {
    const users = await prisma.user.findMany();
    return users.map(toUser);
  }
};