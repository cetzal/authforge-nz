import { Request, Response} from 'express';
import CreateUserService from '../services/users/CreateUserService';
import { CreateUserDTO } from '../types/user.types'; 

export const store = async (req: Request, res: Response) : Promise<void> => {
    try {
        // 1. El body se ajusta al "contrato" del DTO
        const userData: CreateUserDTO = req.body;

        // 2. Se pasa el DTO al servicio
        const data = CreateUserService(userData);
        res.status(200).json({message : 'todo bein'})
    } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' } as any);
  }
}