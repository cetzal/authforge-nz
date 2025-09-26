// Interfaz para la relación con Módulo (siempre es bueno ser explícito)
interface Modulo {
  id: number;
  nombre: string;
}

// Interfaz para la relación con Roles
interface PermissionRole {
  role: {
    id: number;
    nombre: string;
    slug: string;
  };
}
/**
 * Representa la entidad Permiso completa, tal como se recupera de la base de datos,
 * incluyendo sus relaciones.
 */
export interface Permiso {
  id: number;
  slug: string;
  descripcion: string | null; // Asumiendo que la descripción puede ser opcional
  moduloId: number;
  modulo?: Modulo; // La relación es opcional, puede que no siempre se cargue
  roles?: PermissionRole[]; // La relación es opcional
}

export interface CreatePermissionInput {
  slug: string;
  descripcion?: string;
  moduloId: number;
};

export interface UpdatePermissionInput {
  slug?: string;
  descripcion?: string;
};