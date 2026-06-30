import { Router } from 'express';
import {
  handleCreateProduct,
  handleDeleteProduct,
  handleGetAllProduct,
  handleGetProductById,
  handleUpdateProduct,
} from '../controllers/product.controller.js';

import { requireAuth } from '../middleware/auth.middleware.js';
import { requireRole } from '../middleware/role.middleware.js';

const router = Router();

router.get('/', handleGetAllProduct);
router.get('/:id', handleGetProductById);

router.post('/', requireAuth, requireRole('admin'), handleCreateProduct);
router.patch('/:id', requireAuth, requireRole('admin'), handleUpdateProduct);
router.delete('/:id', requireAuth, requireRole('admin'), handleDeleteProduct);

export default router;
