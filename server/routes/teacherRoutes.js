import express from 'express';
import { getTeachers, getTeacherById, updateTeacherProfile, getTeacherClasses } from '../controllers/teacherController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getTeachers);
router.get('/:id', getTeacherById);
router.put('/profile', authMiddleware, updateTeacherProfile);
router.get('/:id/classes', getTeacherClasses);

export default router;
