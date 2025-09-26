import prisma from '../../config/prisma';
import AppError from '../../errors/AppError';
import { CreateUserRoleDTO, UpdateUserRoleDTO, BulkAssignRolesDTO} from '../../types/user-role.types'
import { UserRepository } from '../../repositories/user.repository';
import { RoleRepository } from '../../repositories/role.repository';
import { UserRoleRepository } from '../../repositories/user-role.repository'
// import { PermissionCheckerService } from '../access-control/permission-checker.service';
import { CreateUserRoleInput } from '../../models/user-role';


export class UserRoleService {

  private userRoleRepo: UserRoleRepository;
  private userRepo: UserRepository;
  private roleRepo: RoleRepository;

  constructor() {
    this.userRoleRepo = new UserRoleRepository();
    this.userRepo = new UserRepository();
    this.roleRepo = new RoleRepository();
  }


  // Assign role to user
  async create(data: CreateUserRoleDTO) {
    // 1. Validar que usuario y rol existan
    const [user, role] = await Promise.all([
      this.userRepo.findById(data.userId),
      this.roleRepo.findById(data.roleId),
    ]);

    if (!user) throw new AppError('Usuario no encontrado', 404);
    if (!role) throw new AppError('Rol no encontrado', 404);

    // 2. Validar si la asignación ya existe
    const existingUserRole = await this.userRoleRepo.findUserRoleAssignment(data.userId, data.roleId);
    if (existingUserRole) {
      throw new AppError('El usuario ya tiene asignado este rol', 400);
    }

    // 3. Crear la asignación
    return this.userRoleRepo.create(data);
  }


  // Bulk assign role to multiple users
 async bulkAssign(data: BulkAssignRolesDTO) {
    const role = await this.roleRepo.findById(data.roleId);
    if (!role) throw new AppError('Rol no encontrado', 404);

    const usersFoundCount = await this.userRepo.countByIds(data.userIds);
    if (usersFoundCount !== data.userIds.length) {
      throw new AppError('Algunos de los usuarios especificados no fueron encontrados', 404);
    }

    const userRolesToCreate: CreateUserRoleInput[] = data.userIds.map(userId => ({
      userId: userId,
      roleId: data.roleId,
    }));

    const result = await this.userRoleRepo.createMany(userRolesToCreate);
    
    return {
      message: `Roles asignados a ${result.count} usuarios exitosamente`,
      count: result.count,
    };
  }

  // Get all user roles
  async findAll() {
    try {
      return this.userRoleRepo.findAll();
    } catch (error) {
      throw new AppError('Error al obtener las asignaciones de roles', 500);
    }
  }

  // Get user roles by user ID
   async findByUserId(userId: number) {
    try {
      // Check if user exists
      const user = await this.userRepo.findById(userId);

      if (!user) {
        throw new AppError('Usuario no encontrado', 404);
      }

      return this.userRoleRepo.findByUserId(userId);
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw new AppError('Error al obtener los roles del usuario', 500);
    }
  }

  // Get user role by ID
  async findById(id: number) {
    try {
      const userRole = await this.userRoleRepo.findById(id);

      if (!userRole) {
        throw new AppError('Asignación de rol no encontrada', 404);
      }

      return userRole;
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw new AppError('Error al obtener la asignación de rol', 500);
    }
  }

  // Update user role
  async update(id: number, data: UpdateUserRoleDTO) {
    try {
      // Check if user role exists
      const existingUserRole = await this.userRoleRepo.findById(id);

      if (!existingUserRole) {
        throw new AppError('Asignación de rol no encontrada', 404);
      }

      // Check role scope compatibility if role is being updated
      if (data.roleId) {
        const newRole = await this.roleRepo.findById(data.roleId);
        if (!newRole) throw new AppError('El nuevo rol especificado no fue encontrado', 404);
      }

      return this.userRoleRepo.update(id, data);
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw new AppError('Error al actualizar la asignación de rol', 500);
    }
  }

  // Remove role from user
  async delete(id: number) {
    const existingUserRole = await this.userRoleRepo.findById(id);
    if (!existingUserRole) {
      throw new AppError('Asignación de rol no encontrada', 404);
    }
    await this.userRoleRepo.delete(id);
    return { message: 'Rol eliminado del usuario exitosamente' };
  }

  // Get user permissions by user ID using the new permission checker service
  // getUserPermissions: async (userId: number) => {
  //   try {
  //     return await PermissionCheckerService.getUserPermissions(userId);
  //   } catch (error) {
  //     throw new AppError('Error al obtener los permisos del usuario', 500);
  //   }
  // },
}