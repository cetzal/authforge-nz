import { Request, Response } from 'express';
import { UserRoleService } from '../../services/rbac/user-role.service';
import { CreateUserRoleDTO, BulkAssignRolesDTO, UpdateUserRoleDTO } from '../../types/user-role.types';
import { ApiResponse } from '../../utils/apiResponse';
import AppError from '../../errors/AppError';

const userRoleService = new UserRoleService();

// Assign role to user
export const store = async(req: Request<{}, {}, CreateUserRoleDTO>, res: Response): Promise<Response> => {
  try {
    const userRole = await userRoleService.create(req.body);
    return ApiResponse.success(res, userRole, 'Rol asignado al usuario exitosamente', 201);
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al asignar el rol al usuario', 500);
  }
};

// Bulk assign role to multiple users
export const  bulkAssign = async (req: Request<{}, {}, BulkAssignRolesDTO>, res: Response): Promise<Response> => {
  try {
    const result = await userRoleService.bulkAssign(req.body);
    return ApiResponse.success(res, result, 'Roles asignados en masa exitosamente');
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al asignar roles en masa', 500);
  }
};

  // Get all user roles
export const index = async (req: Request, res: Response): Promise<Response> => {
  try {
    const userRoles = await userRoleService.findAll();
    return ApiResponse.success(res, userRoles, 'Asignaciones de roles obtenidas exitosamente');
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al obtener las asignaciones de roles', 500);
  }
};

  // Get user roles by user ID
export const findByUserId = async (req: Request<{ userId: string }>, res: Response): Promise<Response> => {
  try {
    const userId = parseInt(req.params.userId);
    if (isNaN(userId)) {
      return ApiResponse.error(res, 'ID de usuario inválido', 400);
    }

    const userRoles = await userRoleService.findByUserId(userId);
    return ApiResponse.success(res, userRoles, 'Roles del usuario obtenidos exitosamente');
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al obtener los roles del usuario', 500);
  }
};

  // Get user role by ID
export const findById = async (req: Request<{ id: string }>, res: Response): Promise<Response> => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return ApiResponse.error(res, 'ID de asignación de rol inválido', 400);
    }

    const userRole = await userRoleService.findById(id);
    return ApiResponse.success(res, userRole, 'Asignación de rol obtenida exitosamente');
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al obtener la asignación de rol', 500);
  }
};

// Update user role
export const update = async (req: Request<{ id: string }, {}, UpdateUserRoleDTO>, res: Response): Promise<Response> => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return ApiResponse.error(res, 'ID de asignación de rol inválido', 400);
    }

    const userRole = await userRoleService.update(id, req.body);
    return ApiResponse.success(res, userRole, 'Asignación de rol actualizada exitosamente');
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al actualizar la asignación de rol', 500);
  }
};

// Remove role from user
export const destroy = async (req: Request<{ id: string }>, res: Response): Promise<Response> => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return ApiResponse.error(res, 'ID de asignación de rol inválido', 400);
    }

    const result = await userRoleService.delete(id);
    return ApiResponse.success(res, result, 'Rol eliminado del usuario exitosamente');
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al eliminar la asignación de rol', 500);
  }
};

  // Get user permissions
export const getUserPermissions = async (req: Request<{ userId: string }>, res: Response): Promise<Response> => {
  try {
    const userId = parseInt(req.params.userId);
    if (isNaN(userId)) {
      return ApiResponse.error(res, 'ID de usuario inválido', 400);
    }

    const permissions = await userRoleService.getUserPermissions(userId);
    return ApiResponse.success(res, permissions, 'Permisos del usuario obtenidos exitosamente');
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al obtener los permisos del usuario', 500);
  }
};