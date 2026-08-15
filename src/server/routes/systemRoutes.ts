import { Router } from 'express';
import {
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotification,
  getStudentsReport,
  getAttendanceReport,
  getResultsReport,
  getStudentTranscript,
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  getSettings,
  updateSettings,
} from '../controllers/systemControllers.js';
import { requireAuth, requireRole } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = Router();
router.use(requireAuth);

// Notifications
router.get('/notifications', getNotifications);
router.put('/notifications/:id/read', markNotificationRead);
router.put('/notifications/read-all', markAllNotificationsRead);
router.delete('/notifications/:id', deleteNotification);

// Reports
router.get('/reports/students', getStudentsReport);
router.get('/reports/attendance', getAttendanceReport);
router.get('/reports/results', getResultsReport);
router.get('/reports/transcript/:id', getStudentTranscript);

// Users
router.get('/users', requireRole('admin'), getUsers);
router.post('/users', requireRole('admin'), createUser);
router.put('/users/:id', requireRole('admin'), updateUser);
router.delete('/users/:id', requireRole('admin'), deleteUser);

// Settings
router.get('/settings', getSettings);
router.put('/settings', requireRole('admin'), updateSettings);

// Avatar Upload
router.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    res.status(400).json({ success: false, message: 'No file uploaded' });
    return;
  }
  const fileUrl = `/uploads/${req.file.filename}`;
  res.json({ success: true, message: 'File uploaded successfully', url: fileUrl });
});

export default router;
