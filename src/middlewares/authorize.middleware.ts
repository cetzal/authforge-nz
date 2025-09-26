import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Función de fábrica que crea el middleware
export const authorize = (requiredPermission: string) => {
  // El middleware real que se ejecutará en cada petición
  
  return async (req: Request, res: Response, next: NextFunction) => {
    
    try {
     
      // Asumimos que el middleware de autenticación ya añadió el usuario a `req.user`
      const user = (req as any).user;
      
      if (!user) {
        return res.status(401).json({ message: 'No autenticado.' });
      }

      // 1. Obtener permisos directos del usuario
      const userPermissions = await prisma.userPermiso.findMany({
        where: { userId: user.id },
        include: { permiso: true }, // Incluimos el objeto Permiso para obtener el slug
      });
      const directPermissions = userPermissions.map(up => up.permiso.slug);
      
      // 2. Obtener permisos a través de los roles del usuario
      const userRoles = await prisma.userRole.findMany({
        where: { userId: user.id },
        include: {
          role: {
            include: {
              permisos: { // RolePermiso
                include: {
                  permiso: true, // Permiso
                },
              },
            },
          },
        },
      });
      
      const rolePermissions = userRoles.flatMap(userRole =>
        userRole.role.permisos.map(rolePermiso => rolePermiso.permiso.slug)
      );
      
      // 3. Consolidar todos los permisos y eliminar duplicados
      const allPermissions = new Set([...directPermissions, ...rolePermissions]);

      // 4. Verificar si el permiso requerido está en la lista
      if (allPermissions.has(requiredPermission)) {
        // ¡Éxito! El usuario tiene el permiso.
        return next();
      } else {
        // ¡Fallo! El usuario no tiene el permiso.
        return res.status(403).json({
          message: 'Acceso denegado. No tienes el permiso requerido.',
          requiredPermission: requiredPermission,
        });
      }
    } catch (error) {
      console.error('Error en el middleware de autorización:', error);
      return res.status(500).json({ message: 'Error interno del servidor.' });
    }
  };
};
