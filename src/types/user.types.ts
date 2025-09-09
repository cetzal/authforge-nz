// Interfaz para el objeto de creación de usuario
export interface CreateUserDTO {
  nombre: string;
  email: string;
  status:boolean;
  password: string; // En el DTO aún es texto plano
}

// Interfaz para el objeto de actualización (los campos son opcionales)
export interface UpdateUserDTO {
  nombre?: string;
  email?: string;
}

// El objeto User público que enviaremos en la respuesta (sin contraseña)
export interface User {
  id: string;
  email: string;
  nombre: string;
  status: boolean;
  createdAt: Date;
}