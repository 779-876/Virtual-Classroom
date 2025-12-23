import express from 'express';
import {
  createMaterial,
  getMaterials,
  getMaterialById,
  updateMaterial,
  deleteMaterial,
} from '../controllers/materialController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import roleMiddleware from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, roleMiddleware(['teacher']), createMaterial);
router.get('/', getMaterials);
router.get('/:id', getMaterialById);
router.put('/:id', authMiddleware, updateMaterial);
router.delete('/:id', authMiddleware, deleteMaterial);

export default router;
