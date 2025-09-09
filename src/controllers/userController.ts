import { Request, Response} from 'express';
import CreateUserService from '../services/users/CreateUserService';
import { User, CreateUserDTO, UpdateUserDTO } from '../types/user.types'; 
import { ApiResponse } from '../utils/apiResponse';


export const store = async(req: Request<{}, {}, CreateUserDTO>, res: Response) : Promise<Response> =>{
   try{
        // TypeScript sabe que req.body es de tipo CreateUserDTO
        const userData = req.body;
        // 2. Se pasa el DTO al servicio
        const newUser = await CreateUserService(userData);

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


// Para un endpoint PUT /users/:id
export const update = async (
  req: Request<{ id: string }, User, UpdateUserDTO>, // Params, ResBody, ReqBody
  res: Response
) => {
  const userId = req.params.id; // Tipado correctamente
  const updateData = req.body; // Tipado correctamente
  // ...
}