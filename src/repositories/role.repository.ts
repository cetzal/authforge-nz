import prisma from '../config/prisma'
import { CreateRoleInput, UpdateRoleInput } from "../models/role";

export class RoleRepository {
  // Crear un nuevo rol
  async create(data: CreateRoleInput) {
    return await prisma.role.create({ data });
  }

  // Encontrar todos los roles
  async findAll() {
    return await prisma.role.findMany({
      include: {
        permisos: { include: { permiso: true } },
      },
    });
  }

  // Encontrar un rol por su ID
  async findById(id: number) {
    return await prisma.role.findUnique({
      where: { id },
      include: {
        permisos: { include: { permiso: true } },
      },
    });
  }

  // Encontrar un rol por su slug
  async findBySlug(slug: string) {
    return await prisma.role.findUnique({
      where: { slug },
      include: {
        permisos: { include: { permiso: true } },
      },
    });
  }

  // Actualizar un rol
  async update(id: number, data: UpdateRoleInput) {
    return await prisma.role.update({
      where: { id },
      data,
    });
  }

  // Eliminar un rol
  async delete(id: number) {
    return await prisma.role.delete({ where: { id } });
  }

  // Contar usuarios con un rol específico
  async countUsersWithRole(roleId: number) {
    return await prisma.userRole.count({
      where: { roleId },
    });
  }

  // Asignar un permiso a un rol
  async assignPermission(roleId: number, permisoId: number) {
    return await prisma.rolePermiso.create({
      data: { roleId, permisoId },
    });
  }

  // Encontrar una asignación de permiso a rol
  async findRolePermission(roleId: number, permisoId: number) {
    return await prisma.rolePermiso.findUnique({
      where: {
        roleId_permisoId: { roleId, permisoId },
      },
    });
  }

  // Remover un permiso de un rol
  async removePermission(roleId: number, permisoId: number) {
    return await prisma.rolePermiso.delete({
      where: {
        roleId_permisoId: { roleId, permisoId },
      },
    });
  }
  
  // (Opcional) Para la validación de permisos, es útil tener un método que busque un permiso por ID
  async findPermissionById(permissionId: number) {
    return await prisma.permiso.findUnique({
        where: { id: permissionId },
    });
  }
}