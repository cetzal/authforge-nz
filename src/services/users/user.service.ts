import AppError from "../../errors/AppError";
import { UserRepository } from '../../repositories/user.repository'
import { CreateUserDTO, UpdateUserDTO, User } from '../../types/user.types';
import { hash } from "../../utils/hash";

export class UserService {

  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  // Crear usuario
  async create(data: CreateUserDTO): Promise<User> {
    // Validar email duplicado
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new AppError("El email ya está en uso.", 400);
    }

    // Hashear contraseña
    const hashedPassword = await hash(data.password);

    // Crear usuario
    const newUser = await this.userRepository.create({
      ...data,
      password: hashedPassword,
    });

    // Omitir contraseña al devolver
    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }

  // Obtener todos los usuarios
  async findAll(): Promise<User[]> {
    const users = await this.userRepository.findAll();
    return users.map(({ password, ...user }) => user);
  }

  // Buscar usuario por ID
  async findById(id: number): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new AppError("Usuario no encontrado", 404);
    }
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  // Actualizar usuario
  async update(id: number, data: UpdateUserDTO): Promise<User> {
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) {
      throw new AppError("Usuario no encontrado", 404);
    }

    // Validar email duplicado si cambia
    if (data.email && data.email !== existingUser.email) {
      const userWithSameEmail = await this.userRepository.findByEmail(data.email);
      if (userWithSameEmail) {
        throw new AppError("El email ya está en uso.", 400);
      }
    }

    const updatedUser = await this.userRepository.update(id, data);
    const { password, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword;
  }

  // Eliminar usuario
  async remove(id: number): Promise<void> {
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) {
      throw new AppError("Usuario no encontrado", 404);
    }

    await this.userRepository.delete(id);
  }
}