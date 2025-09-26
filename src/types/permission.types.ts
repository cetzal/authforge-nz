export interface CreatePermissionDTO {
  slug: string;
  descripcion: string;
  moduloId: number;
  accion?: string;
}

export interface UpdatePermissionDTO {
  slug?: string;
  descripcion?: string;
  moduloId?: number;
  accion?: string;
}