import { RoleRepository } from "../../repositories/role.repository";
import { CreateRoleDTO, UpdateRoleDTO } from "../../types/role.types";
import AppError from "../../errors/AppError";

export class RoleService {
  private roleRepository: RoleRepository;

  constructor() {
    this.roleRepository = new RoleRepository();
  }

  // Crear un nuevo rol
  async create(data: CreateRoleDTO) {
    const existingRole = await this.roleRepository.findBySlug(data.slug);
    if (existingRole) {
      throw new AppError('Ya existe un rol con este slug', 400);
    }
    return await this.roleRepository.create(data);
  }

  // Obtener todos los roles
  async findAll() {
    return await this.roleRepository.findAll();
  }

  // Obtener un rol por ID
  async findById(id: number) {
    const role = await this.roleRepository.findById(id);
    if (!role) {
      throw new AppError('Rol no encontrado', 404);
    }
    return role;
  }

  // Obtener un rol por slug
  async findBySlug(slug: string) {
    const role = await this.roleRepository.findBySlug(slug);
    if (!role) {
      throw new AppError('Rol no encontrado', 404);
    }
    return role;
  }

  // Actualizar un rol
  async update(id: number, data: UpdateRoleDTO) {
    const existingRole = await this.roleRepository.findById(id);
    if (!existingRole) {
      throw new AppError('Rol no encontrado', 404);
    }

    if (data.slug && data.slug !== existingRole.slug) {
      const roleWithSameSlug = await this.roleRepository.findBySlug(data.slug);
      if (roleWithSameSlug) {
        throw new AppError('Ya existe un rol con este slug', 400);
      }
    }

    return await this.roleRepository.update(id, data);
  }

  // Eliminar un rol
  async delete(id: number) {
    const existingRole = await this.roleRepository.findById(id);
    if (!existingRole) {
      throw new AppError('Rol no encontrado', 404);
    }

    const userCount = await this.roleRepository.countUsersWithRole(id);
    if (userCount > 0) {
      throw new AppError('No se puede eliminar el rol porque está asignado a usuarios', 400);
    }

    await this.roleRepository.delete(id);
    return { message: 'Rol eliminado exitosamente' };
  }

  // Asignar permiso a un rol
  async assignPermission(roleId: number, permissionId: number) {
    const [role, permission] = await Promise.all([
        this.roleRepository.findById(roleId),
        this.roleRepository.findPermissionById(permissionId) // Usamos el método del repo
    ]);

    if (!role) throw new AppError('Rol no encontrado', 404);
    if (!permission) throw new AppError('Permiso no encontrado', 404);

    const existingAssignment = await this.roleRepository.findRolePermission(roleId, permissionId);
    if (existingAssignment) {
      throw new AppError('El permiso ya está asignado a este rol', 400);
    }

    return await this.roleRepository.assignPermission(roleId, permissionId);
  }

  // Remover permiso de un rol
  async removePermission(roleId: number, permissionId: number) {
    const existingAssignment = await this.roleRepository.findRolePermission(roleId, permissionId);
    if (!existingAssignment) {
      throw new AppError('El permiso no está asignado a este rol', 400);
    }

    await this.roleRepository.removePermission(roleId, permissionId);
    return { message: 'Permiso eliminado del rol exitosamente' };
  }
}