import AppError from "../../errors/AppError";
import { userRepository } from '../../repositories/user.repository'
import { CreateUserDTO, UpdateUserDTO, User } from '../../types/user.types';
import { hash } from "../../utils/hash";

export const create = async(data: CreateUserDTO): Promise<User> => {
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
    const {password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
};

export const findAll = async(): Promise<User[]> => {
  const users = await userRepository.findAll();
  // Remove password from all users
  return users.map(user => {
    const {password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  });
};

export const findById = async(id: number): Promise<User> => {
  const user = await userRepository.findById(id);
  if (!user) {
    throw new AppError('Usuario no encontrado', 404);
  }
  
  const {password, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

export const update = async(id: number, data: UpdateUserDTO): Promise<User> => {
  // Check if user exists
  const existingUser = await userRepository.findById(id);
  if (!existingUser) {
    throw new AppError('Usuario no encontrado', 404);
  }

  // If email is being updated, check if it's already in use
  if (data.email && data.email !== existingUser.email) {
    const userWithSameEmail = await userRepository.findByEmail(data.email);
    if (userWithSameEmail) {
      throw new AppError('El email ya está en uso.', 400);
    }
  }

  // Update user
  const updatedUser = await userRepository.update(id, data);
  
  const {password, ...userWithoutPassword } = updatedUser;
  return userWithoutPassword;
};

export const remove = async(id: number): Promise<void> => {
  // Check if user exists
  const existingUser = await userRepository.findById(id);
  if (!existingUser) {
    throw new AppError('Usuario no encontrado', 404);
  }

  // Delete user
  await userRepository.delete(id);
};