import express from 'express';
import {
  getStudentProgress,
  getProgressById,
  createProgress,
  updateProgress,
  addAssessmentScore,
  markMaterialComplete,
} from '../controllers/progressController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, createProgress);
router.get('/', authMiddleware, getStudentProgress);
router.get('/:id', authMiddleware, getProgressById);
router.put('/:id', authMiddleware, updateProgress);
router.post('/:id/assessment-score', authMiddleware, addAssessmentScore);
router.post('/:id/mark-complete', authMiddleware, markMaterialComplete);

export default router;
