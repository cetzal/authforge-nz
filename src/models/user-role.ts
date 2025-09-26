
export interface UserRole {
  id: number;
  userId: number;
  roleId: number;
  role?: {
    id: number;
    nombre: string;
    scope: string; // ej. global | empresa
  };
  user?: {
    id: number;
    email: string;
    nombre: string;
  };
};

export type CreateUserRoleInput = {
    userId: number;
    roleId: number;
}