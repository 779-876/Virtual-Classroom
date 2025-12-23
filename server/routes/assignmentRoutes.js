import express from 'express';
import {
  createAssignment,
  getAssignments,
  getAssignmentById,
  submitAssignment,
  gradeAssignment,
  updateAssignment,
  deleteAssignment,
} from '../controllers/assignmentController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import roleMiddleware from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, roleMiddleware(['teacher']), createAssignment);
router.get('/', getAssignments);
router.get('/:id', getAssignmentById);
router.post('/:id/submit', authMiddleware, roleMiddleware(['student']), submitAssignment);
router.post('/:id/grade', authMiddleware, roleMiddleware(['teacher']), gradeAssignment);
router.put('/:id', authMiddleware, roleMiddleware(['teacher']), updateAssignment);
router.delete('/:id', authMiddleware, roleMiddleware(['teacher']), deleteAssignment);

export default router;
