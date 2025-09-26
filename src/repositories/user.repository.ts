import prisma from '../config/prisma';
import { User, CreateUserInput } from '../models/user'

export class UserRepository {

  // Encontrar usuario por ID
  async findById(id: number): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { id },
    });
    return user;
  }

  // Encontrar usuario por email
  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { email },
    });
    return user;
  };

  async countByIds(ids: number[]): Promise<number> {
    return await prisma.user.count({ 
      where: {
        id: {
          in: ids,
        },
      },
    }); 
  }

  // Crear nuevo usuario
  async create(userData: CreateUserInput): Promise<User>{
    const user = await prisma.user.create({
      data: userData,
    });
    return user;
  }

  // Actualizar usuario
  async update(id: number, userData: Omit<Partial<CreateUserInput>, "id">): Promise<User> {
    const user = await prisma.user.update({
      where: { id },
      data: userData,
    });
    return user;
  }

  // Eliminar usuario
  async delete(id: number): Promise<User> {
    const user = await prisma.user.delete({
      where: { id },
    });
    return user;
  }
  
  // Listar todos los usuarios
  async findAll(): Promise<User[]> {
    const users = await prisma.user.findMany();
    return users;
  }
};