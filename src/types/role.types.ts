// 1. DTO para la creación de un nuevo Rol (CreateRoleDTO)
// No incluimos 'id' porque es autogenerado por la base de datos.
export interface CreateRoleDTO {
  slug: string;
  nombre: string;
  scope: 'global' | 'empresa' | 'sucursal';
}

// 2. DTO para la actualización de un Rol (UpdateRoleDTO)
// Todos los campos son opcionales. Usamos 'extends' para heredar la estructura
// y 'Partial' para hacer los campos opcionales.
export interface UpdateRoleDTO extends Partial<CreateRoleDTO> {}

// 3. DTO para asignar/remover permisos.
export interface AssignPermissionDTO {
  roleId: number;
  permissionId: number;
}