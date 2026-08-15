import { Router } from 'express';
import {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  importStudentsCSV,
} from '../controllers/studentController.js';
import { requireAuth, requireRole } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);

router.get('/', getStudents);
router.get('/:id', getStudentById);
router.post('/', requireRole('admin', 'faculty'), createStudent);
router.put('/:id', requireRole('admin', 'faculty'), updateStudent);
router.delete('/:id', requireRole('admin'), deleteStudent);
router.post('/import-csv', requireRole('admin'), importStudentsCSV);

export default router;
