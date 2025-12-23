import express from 'express';
import {
  markAttendance,
  getAttendance,
  getAttendanceByDate,
  updateAttendance,
  getAttendanceStats,
} from '../controllers/attendanceController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import roleMiddleware from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, roleMiddleware(['teacher']), markAttendance);
router.get('/', getAttendance);
router.get('/by-date', getAttendanceByDate);
router.get('/stats', getAttendanceStats);
router.put('/:id', authMiddleware, roleMiddleware(['teacher']), updateAttendance);

export default router;
