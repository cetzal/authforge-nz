import prisma from "../config/prisma";
import {Permiso, CreatePermissionInput, UpdatePermissionInput} from "../models/permission";
export class PermissionRepository {
  /**
   * Crea un nuevo permiso en la base de datos.
   * El método ahora espera un 'CreatePermissionInput'.
   * El método ahora promete devolver un 'Permiso'.
   */
  async create(data: CreatePermissionInput): Promise<Permiso> {
    return await prisma.permiso.create({
      data,
      include: { modulo: true },
    });
  }

  /**
   * Encuentra todos los permisos.
   * Promete devolver un array de 'Permiso'.
   */
  async findAll(): Promise<Permiso[]> {
    return await prisma.permiso.findMany({
      include: {
        modulo: true,
        roles: { include: { role: true } },
      },
    });
  }

  /**
   * Encuentra un permiso por su ID.
   * Promete devolver un 'Permiso' o null.
   */
  async findById(id: number): Promise<Permiso | null> {
    return await prisma.permiso.findUnique({
      where: { id },
      include: {
        modulo: true,
        roles: { include: { role: true } },
      },
    });
  }

  /**
   * Encuentra un permiso por su slug.
   * Promete devolver un 'Permiso' o null.
   */
  async findBySlug(slug: string): Promise<Permiso | null> {
    return await prisma.permiso.findUnique({
      where: { slug },
      include: {
        modulo: true,
        roles: { include: { role: true } },
      },
    });
  }

  /**
   * Actualiza un permiso existente.
   * Espera un 'UpdatePermissionInput'.
   * Promete devolver un 'Permiso'.
   */
  async update(id: number, data: UpdatePermissionInput): Promise<Permiso> {
    return await prisma.permiso.update({
      where: { id },
      data,
      include: { modulo: true },
    });
  }

  /**
   * Elimina un permiso de la base de datos.
   */
  async delete(id: number): Promise<void> {
    await prisma.permiso.delete({
      where: { id },
    });
  }

  /**
   * Cuenta a cuántos roles está asignado un permiso.
   */
  async countRolesWithPermission(permissionId: number): Promise<number> {
    return await prisma.rolePermiso.count({
      where: { permisoId: permissionId },
    });
  }
}