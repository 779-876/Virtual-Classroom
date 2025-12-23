import express from 'express';
import {
  createLiveClass,
  getLiveClasses,
  getLiveClassById,
  joinLiveClass,
  leaveLiveClass,
  updateLiveClass,
  deleteLiveClass,
} from '../controllers/liveClassController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import roleMiddleware from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, roleMiddleware(['teacher']), createLiveClass);
router.get('/', getLiveClasses);
router.get('/:id', getLiveClassById);
router.post('/:id/join', authMiddleware, joinLiveClass);
router.post('/:id/leave', authMiddleware, leaveLiveClass);
router.put('/:id', authMiddleware, roleMiddleware(['teacher']), updateLiveClass);
router.delete('/:id', authMiddleware, roleMiddleware(['teacher']), deleteLiveClass);

export default router;
