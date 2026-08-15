import { Router } from 'express';
import {
  getAttendance,
  saveBulkAttendance,
  getStudentAttendanceHistory,
} from '../controllers/attendanceController.js';
import { requireAuth, requireRole } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);

router.get('/', getAttendance);
router.post('/bulk', requireRole('admin', 'faculty'), saveBulkAttendance);
router.get('/student/:studentId', getStudentAttendanceHistory);

export default router;
