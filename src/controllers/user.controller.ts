import { Request, Response} from 'express';
import { UserService } from '../services/users/user.service';
import { User, CreateUserDTO, UpdateUserDTO } from '../types/user.types'; 
import { ApiResponse } from '../utils/apiResponse';
import { validate, userValidationRules } from '../middlewares/validation.middleware';

const userService = new UserService();

export const store = async(req: Request<{}, {}, CreateUserDTO>, res: Response) : Promise<Response> =>{
   try{
        // TypeScript sabe que req.body es de tipo CreateUserDTO
        const userData = req.body;
        // 2. Se pasa el DTO al servicio
        const newUser = await userService.create(userData);

        return ApiResponse.success<User>(
            res,
            newUser,
            'Usuario creado exitosamente.',
            201
        );
    }catch(error: any){
        return ApiResponse.error(res, error.message, 400);
    }
}

export const index = async(req: Request, res: Response) : Promise<Response> =>{
   try{
        const users = await userService.findAll();
        return ApiResponse.success<User[]>(
            res,
            users,
            'Usuarios obtenidos exitosamente.',
            200
        );
    }catch(error: any){
        return ApiResponse.error(res, error.message, 500);
    }
}

export const show = async(req: Request<{ id: string }>, res: Response) : Promise<Response> =>{
   try{
        const userId = parseInt(req.params.id);
        if (isNaN(userId)) {
            return ApiResponse.error(res, 'ID de usuario inválido', 400);
        }
        
        const user = await userService.findById(userId);
        return ApiResponse.success<User>(
            res,
            user,
            'Usuario obtenido exitosamente.',
            200
        );
    }catch(error: any){
        if (error.message === 'Usuario no encontrado') {
            return ApiResponse.error(res, error.message, 404);
        }
        return ApiResponse.error(res, error.message, 500);
    }
}

export const update = async (
  req: Request<{ id: string }, {}, UpdateUserDTO>,
  res: Response
): Promise<Response> => {
  try {
    const userId = parseInt(req.params.id);
    if (isNaN(userId)) {
      return ApiResponse.error(res, 'ID de usuario inválido', 400);
    }
    
    const updateData = req.body;
    const user = await userService.update(userId, updateData);
    
    return ApiResponse.success<User>(
      res,
      user,
      'Usuario actualizado exitosamente.',
      200
    );
  } catch (error: any) {
    if (error.message === 'Usuario no encontrado') {
      return ApiResponse.error(res, error.message, 404);
    }
    return ApiResponse.error(res, error.message, 400);
  }
}

export const destroy = async (
  req: Request<{ id: string }>,
  res: Response
): Promise<Response> => {
  try {
    const userId = parseInt(req.params.id);
    if (isNaN(userId)) {
      return ApiResponse.error(res, 'ID de usuario inválido', 400);
    }
    
    await userService.remove(userId);
    
    return ApiResponse.success<null>(
      res,
      null,
      'Usuario eliminado exitosamente.',
      200
    );
  } catch (error: any) {
    if (error.message === 'Usuario no encontrado') {
      return ApiResponse.error(res, error.message, 404);
    }
    return ApiResponse.error(res, error.message, 500);
  }
}