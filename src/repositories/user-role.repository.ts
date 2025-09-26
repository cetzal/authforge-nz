import { PrismaClient } from '@prisma/client';
import { UserRole, CreateUserRoleInput } from '../models/user-role'

const prisma = new PrismaClient();

export class UserRoleRepository {

  async create(data: CreateUserRoleInput) {
    return prisma.userRole.create({
      data,
      include: { user: true, role: true },
    });
  }

  async createMany(data: CreateUserRoleInput[]) {
    return prisma.userRole.createMany({
      data,
      skipDuplicates: true,
    });
  }

  async findAll(): Promise<UserRole[]> {
    return prisma.userRole.findMany({
      include: { user: true, role: true },
    });
  }

  async findById(id: number):Promise<UserRole | null> {
    return prisma.userRole.findUnique({
      where: { id },
      include: { user: true, role: true },
    });
  }

  async findByUserId(userId: number) {
    return prisma.userRole.findMany({
      where: { userId },
      include: {
        role: { include: { permisos: { include: { permiso: true } } } }
      },
    });
  }

  async findFirst(where: any) {
    return prisma.userRole.findFirst({ where });
  }

  async findUserRoleAssignment(userId: number, roleId: number): Promise<UserRole | null> { 
    return prisma.userRole.findFirst({
        where: {
          userId: userId,
          roleId: roleId,
        },
      });
  }

  async update(id: number, data: any) {
    return prisma.userRole.update({
      where: { id },
      data,
      include: { user: true, role: true },
    });
  }

  async delete(id: number) {
    return prisma.userRole.delete({ where: { id } });
  }
}
