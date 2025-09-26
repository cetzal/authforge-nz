export interface CreateUserRoleDTO {
  userId: number;
  roleId: number;
}

export interface UpdateUserRoleDTO {
  roleId?: number;
}

export interface BulkAssignRolesDTO {
  userIds: number[];
  roleId: number;
}