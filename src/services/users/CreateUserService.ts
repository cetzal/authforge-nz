import AppError from "../../errors/AppError";
import { userRepository } from '../../repositories/user.repository'
import { CreateUserDTO, User } from '../../types/user.types';
import { hash, hash_compare } from "../../utils/hash";

const CreateUserService = async(data: CreateUserDTO): Promise<User> => {
    // Lógica de negocio (ej: validar si el email ya existe)
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new Error('El email ya está en uso.');
    }

    // Lógica de negocio (ej: hashear la contraseña antes de guardarla)
    const hashedPassword = await hash(data.password);

    // Llama al repositorio con los datos listos para ser guardados
    const newUser = await userRepository.create({
      ...data,
      password: hashedPassword,
    });

    // Devuelve un objeto que cumple con el contrato de "User"
    // Omitimos la contraseña por seguridad
    const {...userWithoutPassword } = newUser;
    return userWithoutPassword;
};

export default CreateUserService;
