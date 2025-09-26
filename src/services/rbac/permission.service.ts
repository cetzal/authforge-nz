import { PermissionRepository } from "../../repositories/permission.repository";
import { CreatePermissionDTO, UpdatePermissionDTO } from "../../types/permission.types";
import AppError from "../../errors/AppError";
export class PermissionService {
  private readonly permissionRepo: PermissionRepository;

  // Usamos Inyección de Dependencias para mayor flexibilidad y capacidad de prueba.
  constructor(permissionRepo: PermissionRepository) {
    this.permissionRepo = permissionRepo;
  }

  /**
   * Crea un nuevo permiso, validando que el slug no exista previamente.
   */
  async create(data: CreatePermissionDTO) {
    // Lógica de negocio: validar si el slug ya existe.
    const existingPermission = await this.permissionRepo.findBySlug(data.slug);
    if (existingPermission) {
      throw new AppError('Ya existe un permiso con este slug', 400);
    }

    // Delegar la creación al repositorio.
    return this.permissionRepo.create(data);
  }

  /**
   * Obtiene todos los permisos.
   */
  async findAll() {
    return this.permissionRepo.findAll();
  }

  /**
   * Obtiene un permiso por su ID, validando que exista.
   */
  async findById(id: number) {
    const permission = await this.permissionRepo.findById(id);
    if (!permission) {
      throw new AppError('Permiso no encontrado', 404);
    }
    return permission;
  }

  /**
   * Obtiene un permiso por su slug, validando que exista.
   */
  async findBySlug(slug: string) {
    const permission = await this.permissionRepo.findBySlug(slug);
    if (!permission) {
      throw new AppError('Permiso no encontrado', 404);
    }
    return permission;
  }

  /**
   * Actualiza un permiso.
   */
  async update(id: number, data: UpdatePermissionDTO) {
    // Lógica de negocio: validar que el permiso a actualizar exista.
    const permissionToUpdate = await this.permissionRepo.findById(id);
    if (!permissionToUpdate) {
      throw new AppError('Permiso no encontrado', 404);
    }

    // Lógica de negocio: si se actualiza el slug, validar que el nuevo no esté en uso.
    if (data.slug && data.slug !== permissionToUpdate.slug) {
      const existingPermission = await this.permissionRepo.findBySlug(data.slug);
      if (existingPermission) {
        throw new AppError('Ya existe un permiso con este slug', 400);
      }
    }

    return this.permissionRepo.update(id, data);
  }

  /**
   * Elimina un permiso.
   */
  async delete(id: number) {
    // Lógica de negocio: validar que el permiso a eliminar exista.
    const permissionToDelete = await this.permissionRepo.findById(id);
    if (!permissionToDelete) {
      throw new AppError('Permiso no encontrado', 404);
    }

    // Lógica de negocio: validar que el permiso no esté asignado a ningún rol.
    const roleCount = await this.permissionRepo.countRolesWithPermission(id);
    if (roleCount > 0) {
      throw new AppError('No se puede eliminar el permiso porque está asignado a uno o más roles', 400);
    }

    await this.permissionRepo.delete(id);
    return { message: 'Permiso eliminado exitosamente' };
  }
}