import { Router } from 'express';
import { roleController } from '../controllers/rbac/role.controller';
import { permissionController } from '../controllers/rbac/permission.controller';
import { moduleController } from '../controllers/rbac/module.controller';
import { userRoleController } from '../controllers/rbac/user-role.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { requireRole, requirePermission } from '../middlewares/rbac.middleware';
import { validate, userValidationRules } from '../middlewares/validation.middleware';

const router = Router();

// Role routes
router.post('/roles', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  roleController.create
);

router.get('/roles', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  roleController.findAll
);

router.get('/roles/:id', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  roleController.findById
);

router.put('/roles/:id', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  roleController.update
);

router.delete('/roles/:id', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  roleController.delete
);

router.post('/roles/:roleId/permissions', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  roleController.assignPermission
);

router.delete('/roles/:roleId/permissions', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  roleController.removePermission
);

// Permission routes
router.post('/permissions', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  permissionController.create
);

router.get('/permissions', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  permissionController.findAll
);

router.get('/permissions/:id', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  permissionController.findById
);

router.get('/permissions/code/:slug', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  permissionController.findBySlug
);

router.put('/permissions/:id', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  permissionController.update
);

router.delete('/permissions/:id', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  permissionController.delete
);

// Module routes
router.post('/modules', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  moduleController.create
);

router.get('/modules', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  moduleController.findAll
);

router.get('/modules/:id', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  moduleController.findById
);

router.get('/modules/code/:slug', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  moduleController.findBySlug
);

router.put('/modules/:id', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  moduleController.update
);

router.delete('/modules/:id', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  moduleController.delete
);

// User role routes
router.post('/user-roles', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  userRoleController.create
);

router.post('/user-roles/bulk-assign', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  userRoleController.bulkAssign
);

router.get('/user-roles', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  userRoleController.findAll
);

router.get('/user-roles/:id', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  userRoleController.findById
);

router.get('/users/:userId/roles', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  userRoleController.findByUserId
);

router.put('/user-roles/:id', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  userRoleController.update
);

router.delete('/user-roles/:id', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  userRoleController.delete
);

router.get('/users/:userId/permissions', 
  authenticate, 
  requireRole('super_admin', 'admin'), 
  userRoleController.getUserPermissions
);

export default router;