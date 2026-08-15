export interface User {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  role: 'admin' | 'faculty' | 'student';
  phone?: string;
  avatar?: string;
  department?: string;
  isActive?: boolean;
  lastLogin?: string;
  createdAt?: string;
}

export interface Student {
  _id: string;
  student_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  gender: 'Male' | 'Female' | 'Other';
  department: string;
  course: string;
  semester: number;
  year: number;
  admission_date: string;
  address?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  guardian_name?: string;
  guardian_phone?: string;
  status: 'Active' | 'Inactive' | 'Graduated' | 'Suspended';
  profile_photo?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Department {
  _id: string;
  name: string;
  code: string;
  description?: string;
  head?: string;
  headOfDepartment?: string;
  isActive?: boolean;
}

export interface Course {
  _id: string;
  name: string;
  code: string;
  department: string;
  duration?: number;
  durationYears?: number;
  semesters?: number;
  totalSemesters?: number;
  isActive?: boolean;
}

export interface Subject {
  _id: string;
  name: string;
  code: string;
  course: string;
  department?: string;
  semester: number;
  credits: number;
}

export interface AttendanceRecord {
  _id?: string;
  student?: Student | string;
  student_id?: Student | string;
  date: string;
  subject: string;
  status: 'present' | 'absent' | 'late';
  markedBy?: string;
}

export interface ResultRecord {
  _id: string;
  student?: Student | string;
  student_id?: Student | string;
  subject?: string;
  subject_id?: string;
  exam?: string;
  exam_id?: string;
  marks?: number;
  marksObtained?: number;
  maxMarks?: number;
  totalMarks?: number;
  grade: string;
  gradePoint: number;
  semester?: number;
  published?: boolean;
  remarks?: string;
  enteredBy?: string;
  createdAt?: string;
}

export type Result = ResultRecord;

export interface Exam {
  _id: string;
  title?: string;
  name?: string;
  type: 'Midterm' | 'Final' | 'Quiz' | 'Assignment' | 'Practical';
  date?: string;
  startDate?: string;
  endDate?: string;
  semester?: number;
  year?: number;
  course?: string;
  subjects?: string[];
  status?: 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';
}

export interface NotificationItem {
  _id: string;
  recipient?: string;
  title: string;
  message: string;
  type: 'attendance_warning' | 'result_published' | 'exam_reminder' | 'system' | 'admission';
  read: boolean;
  createdAt: string;
}

export interface SettingsData {
  _id?: string;
  institutionName: string;
  email?: string;
  phone?: string;
  address?: string;
  attendanceThreshold?: number;
  academicYear?: string;
  semesterSystem?: string;
  allowStudentProfileEdit?: boolean;
  enableNotifications?: boolean;
  theme?: string;
}

export interface AuditLogItem {
  _id: string;
  user?: string;
  userName?: string;
  action: string;
  entity: string;
  entityId?: string;
  metadata?: any;
  timestamp: string;
}

export interface PaginationInfo {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
