// Interfaz para el objeto de creación de usuario
export interface CreateUserDTO {
  nombre: string;
  email: string;
  password: string; // En el DTO aún es texto plano
  status: boolean;
}

// Interfaz para el objeto de actualización (los campos son opcionales)
export interface UpdateUserDTO {
  nombre?: string;
  email?: string;
  status?: boolean;
}

// El objeto User público que enviaremos en la respuesta (sin contraseña)
export interface User {
  id: number;
  email: string;
  nombre: string;
  status: boolean;
  createdAt: Date;
  updatedAt: Date;
}