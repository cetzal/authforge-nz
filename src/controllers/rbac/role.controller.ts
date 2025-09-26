import { Request, Response } from 'express';
import { RoleService } from '../../services/rbac/role.service';
import { CreateRoleDTO, UpdateRoleDTO } from '../../types/role.types';
import { ApiResponse } from '../../utils/apiResponse';
import AppError from '../../errors/AppError';

const roleService = new RoleService();

// Create a new role
export const store = async(req: Request<{}, {}, CreateRoleDTO>, res: Response): Promise<Response> => {
  try {
    const role = await roleService.create(req.body);
    return ApiResponse.success(res, role, 'Rol creado exitosamente', 201);
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al crear el rol', 500);
  }
};

// Get all roles
export const index = async (req: Request, res: Response): Promise<Response> => {
  try {
    const roles = await roleService.findAll();
    return ApiResponse.success(res, roles, 'Roles obtenidos exitosamente');
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al obtener los roles', 500);
  }
};

 // Get role by ID
export const show = async (req: Request<{ id: string }>, res: Response): Promise<Response> => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return ApiResponse.error(res, 'ID de rol inválido', 400);
    }

    const role = await roleService.findById(id);
    return ApiResponse.success(res, role, 'Rol obtenido exitosamente');
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al obtener el rol', 500);
  }
};

// Update role
export const update = async (req: Request<{ id: string }, {}, UpdateRoleDTO>, res: Response): Promise<Response> => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return ApiResponse.error(res, 'ID de rol inválido', 400);
    }

    const role = await roleService.update(id, req.body);
    return ApiResponse.success(res, role, 'Rol actualizado exitosamente');
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al actualizar el rol', 500);
  }
};

  // Delete role
export const destroy = async (req: Request<{ id: string }>, res: Response): Promise<Response> => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return ApiResponse.error(res, 'ID de rol inválido', 400);
    }

    const result = await roleService.delete(id);
    return ApiResponse.success(res, result, 'Rol eliminado exitosamente');
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al eliminar el rol', 500);
  }
};

 // Assign permission to role
export const assignPermission = async (req: Request<{ roleId: string }, {}, { permissionId: number }>, res: Response): Promise<Response> => {
  try {
    const roleId = parseInt(req.params.roleId);
    const { permissionId } = req.body;

    if (isNaN(roleId) || isNaN(permissionId)) {
      return ApiResponse.error(res, 'IDs de rol o permiso inválidos', 400);
    }

    const result = await roleService.assignPermission(roleId, permissionId);
    return ApiResponse.success(res, result, 'Permiso asignado al rol exitosamente');
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al asignar el permiso al rol', 500);
  }
};

  // Remove permission from role
export const removePermission = async (req: Request<{ roleId: string }, {}, { permissionId: number }>, res: Response): Promise<Response> => {
  try {
    const roleId = parseInt(req.params.roleId);
    const { permissionId } = req.body;

    if (isNaN(roleId) || isNaN(permissionId)) {
      return ApiResponse.error(res, 'IDs de rol o permiso inválidos', 400);
    }

    const result = await roleService.removePermission(roleId, permissionId);
    return ApiResponse.success(res, result, 'Permiso eliminado del rol exitosamente');
  } catch (error: any) {
    if (error instanceof AppError) {
      return ApiResponse.error(res, error.message, error.statusCode);
    }
    return ApiResponse.error(res, 'Error al eliminar el permiso del rol', 500);
  }
};