export interface User {
    id: number;
  email: string;
  nombre: string;
  status: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserInput {
  email: string;
  nombre: string;
  password: string;
  status: boolean;
}