import { Response } from 'express';
import Department from '../models/Department.js';
import Course from '../models/Course.js';
import Subject from '../models/Subject.js';
import Exam from '../models/Exam.js';
import { AuthRequest } from '../middleware/authMiddleware.js';

const normalizeExamDocument = (exam: any = {}) => {
  const title = exam.title || exam.name || 'Untitled Exam';
  const name = exam.name || exam.title || title;
  const type = exam.type || 'Midterm';
  const defaultDate = new Date().toISOString().split('T')[0];
  const date = exam.date || exam.startDate || defaultDate;
  const startDate = exam.startDate || date;
  const endDate = exam.endDate || date;
  const course = exam.course || 'General';
  const semester = Number(exam.semester ?? 1);
  const year = Number(exam.year ?? new Date().getFullYear());
  const subjects = Array.isArray(exam.subjects) ? exam.subjects : [];
  const status = exam.status || 'Upcoming';

  return {
    title,
    name,
    type,
    date,
    startDate,
    endDate,
    semester,
    year,
    course,
    subjects,
    status,
  };
};

// DEPARTMENT
export const getDepartments = async (req: AuthRequest, res: Response) => {
  const departments = await (Department as any).find().sort({ name: 1 });
  res.json({ success: true, data: departments });
};

export const createDepartment = async (req: AuthRequest, res: Response) => {
  const { name, code, description, headOfDepartment } = req.body;
  if (!name || !code) {
    res.status(400).json({ success: false, message: 'Name and Code are required.' });
    return;
  }
  const existing = await (Department as any).findOne({ code: code.toUpperCase() });
  if (existing) {
    res.status(409).json({ success: false, message: `Department code ${code} already exists.` });
    return;
  }
  const department = await Department.create({ name, code: code.toUpperCase(), description, headOfDepartment });
  res.status(201).json({ success: true, message: 'Department created', data: { department } });
};

export const updateDepartment = async (req: AuthRequest, res: Response) => {
  const department = await (Department as any).findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!department) {
    res.status(404).json({ success: false, message: 'Department not found' });
    return;
  }
  res.json({ success: true, message: 'Department updated', data: { department } });
};

export const deleteDepartment = async (req: AuthRequest, res: Response) => {
  await (Department as any).findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Department deleted' });
};

// COURSE
export const getCourses = async (req: AuthRequest, res: Response) => {
  const courses = await (Course as any).find().sort({ name: 1 });
  res.json({ success: true, data: courses });
};

export const createCourse = async (req: AuthRequest, res: Response) => {
  const { name, code, department, durationYears, totalSemesters } = req.body;
  if (!name || !code || !department) {
    res.status(400).json({ success: false, message: 'Name, Code, and Department are required.' });
    return;
  }
  const course = await Course.create({ name, code: code.toUpperCase(), department, durationYears, totalSemesters });
  res.status(201).json({ success: true, message: 'Course created', data: { course } });
};

export const updateCourse = async (req: AuthRequest, res: Response) => {
  const course = await (Course as any).findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ success: true, message: 'Course updated', data: { course } });
};

export const deleteCourse = async (req: AuthRequest, res: Response) => {
  await (Course as any).findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Course deleted' });
};

// SUBJECT
export const getSubjects = async (req: AuthRequest, res: Response) => {
  const subjects = await (Subject as any).find().sort({ semester: 1, name: 1 });
  res.json({ success: true, data: subjects });
};

export const createSubject = async (req: AuthRequest, res: Response) => {
  const { name, code, course, department, semester, credits } = req.body;
  if (!name || !code || !course || !semester) {
    res.status(400).json({ success: false, message: 'Name, Code, Course, and Semester are required.' });
    return;
  }
  const subject = await Subject.create({ name, code: code.toUpperCase(), course, department, semester, credits });
  res.status(201).json({ success: true, message: 'Subject created', data: { subject } });
};

export const updateSubject = async (req: AuthRequest, res: Response) => {
  const subject = await (Subject as any).findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ success: true, message: 'Subject updated', data: { subject } });
};

export const deleteSubject = async (req: AuthRequest, res: Response) => {
  await (Subject as any).findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Subject deleted' });
};

// EXAM
export const getExams = async (req: AuthRequest, res: Response) => {
  const exams = await (Exam as any).find().sort({ startDate: 1, date: 1, name: 1 });
  res.json({ success: true, data: exams });
};

export const createExam = async (req: AuthRequest, res: Response) => {
  const { title, name, type, startDate, endDate, date, semester, year, course, subjects, status } = req.body;
  const examTitle = title || name;
  if (!examTitle || !type) {
    res.status(400).json({ success: false, message: 'Title and Type are required.' });
    return;
  }

  const normalized = normalizeExamDocument({
    title: examTitle,
    name: name || examTitle,
    type,
    startDate: startDate || date,
    endDate,
    date: date || startDate,
    semester,
    year,
    course,
    subjects,
    status,
  });

  const exam = await Exam.create(normalized);
  res.status(201).json({ success: true, message: 'Exam created', data: { exam } });
};

export const updateExam = async (req: AuthRequest, res: Response) => {
  const payload = normalizeExamDocument(req.body);
  const exam = await (Exam as any).findByIdAndUpdate(req.params.id, payload, { new: true });
  res.json({ success: true, message: 'Exam updated', data: { exam } });
};

export const deleteExam = async (req: AuthRequest, res: Response) => {
  await (Exam as any).findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Exam deleted' });
};
