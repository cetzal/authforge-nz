export interface User {
  email: string;
  nombre: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserInput {
  email: string;
  nombre: string;
  password: string;
  status: boolean;
}