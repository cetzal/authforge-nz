// Primero, definimos una interfaz para la relación con los permisos,
// ya que es un objeto anidado.
interface RolePermission {
  permiso: {
    id: number;
    // ... otros campos del modelo Permiso
    nombre: string;
    slug: string;
  };
  // ... otros campos de la tabla intermedia RolePermiso si los hubiera
};

// Ahora, la interfaz principal para el modelo Role.
export interface Role {
  id: number;
  slug: string;
  nombre: string;
  scope: 'global' | 'empresa' | 'sucursal'; // Usamos un tipo literal para mayor seguridad
  permisos?: RolePermission[]; // La relación es opcional, puede que no siempre la carguemos
  userRoles?: any[]; // Puedes definir una interfaz para UserRole si lo necesitas
};

/**
 * Representa los datos necesarios para crear un nuevo Rol.
 * No incluye el 'id', ya que es generado automáticamente por la base de datos.
 */
export type CreateRoleInput = {
  slug: string;
  nombre: string;
  scope: 'global' | 'empresa' | 'sucursal';
};


/**
 * Representa los datos para actualizar un Rol existente.
 * Todos los campos son opcionales.
 */
export type UpdateRoleInput = Partial<CreateRoleInput>;