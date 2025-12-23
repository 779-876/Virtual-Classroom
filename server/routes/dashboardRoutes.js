import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Dashboard endpoints (role-based returns)
router.get('/student-dashboard', authMiddleware, (req, res) => {
  res.json({ success: true, dashboard: 'student' });
});

router.get('/teacher-dashboard', authMiddleware, (req, res) => {
  res.json({ success: true, dashboard: 'teacher' });
});

router.get('/parent-dashboard', authMiddleware, (req, res) => {
  res.json({ success: true, dashboard: 'parent' });
});

export default router;
