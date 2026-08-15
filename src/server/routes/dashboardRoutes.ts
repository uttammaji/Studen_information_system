import { Router } from 'express';
import {
  getDashboardStats,
  getAttendanceTrend,
  getResultsSummary,
} from '../controllers/dashboardController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);

router.get('/stats', getDashboardStats);
router.get('/attendance-trend', getAttendanceTrend);
router.get('/results-summary', getResultsSummary);

export default router;
