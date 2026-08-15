import { Response } from 'express';
import Notification from '../models/Notification.js';
import Student from '../models/Student.js';
import Attendance from '../models/Attendance.js';
import Result from '../models/Result.js';
import User from '../models/User.js';
import Settings from '../models/Settings.js';
import AuditLog from '../models/AuditLog.js';
import { AuthRequest } from '../middleware/authMiddleware.js';

// NOTIFICATIONS
export const getNotifications = async (req: AuthRequest, res: Response) => {
  const notifications = await (Notification as any).find().sort({ createdAt: -1 }).limit(30);
  const unreadCount = await (Notification as any).countDocuments({ read: false });
  res.json({ success: true, data: { notifications, unreadCount } });
};

export const markNotificationRead = async (req: AuthRequest, res: Response) => {
  await (Notification as any).findByIdAndUpdate(req.params.id, { read: true });
  res.json({ success: true, message: 'Notification marked as read' });
};

export const markAllNotificationsRead = async (req: AuthRequest, res: Response) => {
  await (Notification as any).updateMany({ read: false }, { read: true });
  res.json({ success: true, message: 'All notifications marked as read' });
};

export const deleteNotification = async (req: AuthRequest, res: Response) => {
  await (Notification as any).findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Notification deleted' });
};

// REPORTS
export const getStudentsReport = async (req: AuthRequest, res: Response) => {
  const { department, course, status } = req.query;
  const query: any = {};
  if (department) query.department = department;
  if (course) query.course = course;
  if (status) query.status = status;

  const students = await (Student as any).find(query).sort({ department: 1, last_name: 1 });
  res.json({ success: true, data: { students } });
};

export const getAttendanceReport = async (req: AuthRequest, res: Response) => {
  const { department, course, startDate, endDate } = req.query;
  const query: any = {};
  if (startDate && endDate) {
    query.date = { $gte: startDate, $lte: endDate };
  }

  let attendance = await (Attendance as any).find(query).populate('student_id');
  if (department) {
    attendance = attendance.filter((a: any) => a.student_id && a.student_id.department === department);
  }
  if (course) {
    attendance = attendance.filter((a: any) => a.student_id && a.student_id.course === course);
  }

  res.json({ success: true, data: { attendance } });
};

export const getResultsReport = async (req: AuthRequest, res: Response) => {
  const { exam, semester } = req.query;
  const query: any = {};
  if (exam) query.exam_id = exam;
  if (semester) query.semester = Number(semester);

  const results = await (Result as any).find(query).populate('student_id');
  res.json({ success: true, data: { results } });
};

export const getStudentTranscript = async (req: AuthRequest, res: Response) => {
  const student = await (Student as any).findById(req.params.id);
  if (!student) {
    res.status(404).json({ success: false, message: 'Student not found' });
    return;
  }

  const results = await (Result as any).find({ student_id: student._id }).sort({ createdAt: 1 });
  const attendance = await (Attendance as any).find({ student_id: student._id });

  const totalAttendance = attendance.length;
  const presentAttendance = attendance.filter((a: any) => a.status === 'present' || a.status === 'late').length;
  const attendancePercentage = totalAttendance > 0 ? ((presentAttendance / totalAttendance) * 100).toFixed(1) : '100.0';

  let totalGP = 0;
  results.forEach((r: any) => (totalGP += r.gradePoint || 0));
  const cgpa = results.length > 0 ? (totalGP / results.length).toFixed(2) : '0.00';

  res.json({
    success: true,
    data: {
      student,
      results,
      attendanceSummary: {
        total: totalAttendance,
        present: presentAttendance,
        percentage: Number(attendancePercentage),
      },
      academicSummary: {
        totalSubjects: results.length,
        cgpa: Number(cgpa),
      },
    },
  });
};

// USERS MANAGEMENT
export const getUsers = async (req: AuthRequest, res: Response) => {
  const users = await (User as any).find().select('-password').sort({ createdAt: -1 });
  res.json({ success: true, data: users });
};

export const createUser = async (req: AuthRequest, res: Response) => {
  const { name, email, password, role, phone, department } = req.body;
  if (!name || !email || !password || !role) {
    res.status(400).json({ success: false, message: 'Name, Email, Password, and Role are required.' });
    return;
  }

  const existing = await (User as any).findOne({ email: email.toLowerCase() });
  if (existing) {
    res.status(409).json({ success: false, message: 'User with this email already exists.' });
    return;
  }

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password,
    role,
    phone: phone || '',
    department: department || '',
    isActive: true,
  });

  await AuditLog.create({
    user: req.user?._id,
    userName: req.user?.name || 'Admin',
    action: 'CREATE_USER',
    entity: 'User',
    entityId: user._id.toString(),
  });

  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        department: user.department,
        isActive: user.isActive,
      },
    },
  });
};

export const updateUser = async (req: AuthRequest, res: Response) => {
  const { name, phone, role, department, isActive, password } = req.body;
  const user = await (User as any).findById(req.params.id);
  if (!user) {
    res.status(404).json({ success: false, message: 'User not found' });
    return;
  }

  if (name) user.name = name;
  if (phone !== undefined) user.phone = phone;
  if (role) user.role = role;
  if (department !== undefined) user.department = department;
  if (isActive !== undefined) user.isActive = isActive;
  if (password) user.password = password;

  await user.save();
  res.json({ success: true, message: 'User updated successfully' });
};

export const deleteUser = async (req: AuthRequest, res: Response) => {
  await (User as any).findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'User deleted' });
};

// SETTINGS
export const getSettings = async (req: AuthRequest, res: Response) => {
  let settings = await (Settings as any).findOne();
  if (!settings) {
    settings = await Settings.create({});
  }
  res.json({ success: true, data: { settings } });
};

export const updateSettings = async (req: AuthRequest, res: Response) => {
  let settings = await (Settings as any).findOne();
  if (!settings) {
    settings = await Settings.create(req.body);
  } else {
    Object.assign(settings, req.body);
    await settings.save();
  }

  await AuditLog.create({
    user: req.user?._id,
    userName: req.user?.name || 'Admin',
    action: 'UPDATE_SETTINGS',
    entity: 'Settings',
    entityId: settings._id.toString(),
  });

  res.json({ success: true, message: 'Settings updated successfully', data: { settings } });
};
