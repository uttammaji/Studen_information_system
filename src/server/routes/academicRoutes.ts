import { Router } from 'express';
import {
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  getSubjects,
  createSubject,
  updateSubject,
  deleteSubject,
  getExams,
  createExam,
  updateExam,
  deleteExam,
} from '../controllers/academicControllers.js';
import { requireAuth, requireRole } from '../middleware/authMiddleware.js';

const router = Router();
router.use(requireAuth);

// Departments
router.get('/departments', getDepartments);
router.post('/departments', requireRole('admin'), createDepartment);
router.put('/departments/:id', requireRole('admin'), updateDepartment);
router.delete('/departments/:id', requireRole('admin'), deleteDepartment);

// Courses
router.get('/courses', getCourses);
router.post('/courses', requireRole('admin'), createCourse);
router.put('/courses/:id', requireRole('admin'), updateCourse);
router.delete('/courses/:id', requireRole('admin'), deleteCourse);

// Subjects
router.get('/subjects', getSubjects);
router.post('/subjects', requireRole('admin', 'faculty'), createSubject);
router.put('/subjects/:id', requireRole('admin', 'faculty'), updateSubject);
router.delete('/subjects/:id', requireRole('admin'), deleteSubject);

// Exams
router.get('/exams', getExams);
router.post('/exams', requireRole('admin', 'faculty'), createExam);
router.put('/exams/:id', requireRole('admin', 'faculty'), updateExam);
router.delete('/exams/:id', requireRole('admin'), deleteExam);

export default router;
