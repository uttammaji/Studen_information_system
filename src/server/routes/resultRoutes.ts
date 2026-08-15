import { Router } from 'express';
import {
  getResults,
  createResult,
  updateResult,
  deleteResult,
  getStudentResultsAndGPA,
} from '../controllers/resultController.js';
import { requireAuth, requireRole } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);

router.get('/', getResults);
router.post('/', requireRole('admin', 'faculty'), createResult);
router.put('/:id', requireRole('admin', 'faculty'), updateResult);
router.delete('/:id', requireRole('admin'), deleteResult);
router.get('/student/:studentId', getStudentResultsAndGPA);

export default router;
