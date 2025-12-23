import express from 'express';
import { getStudents, getStudentById, updateStudentProfile, getEnrolledClasses } from '../controllers/studentController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getStudents);
router.get('/:id', getStudentById);
router.put('/profile', authMiddleware, updateStudentProfile);
router.get('/:id/classes', getEnrolledClasses);

export default router;
