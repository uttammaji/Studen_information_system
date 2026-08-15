import { Response } from 'express';
import Result from '../models/Result.js';
import Student from '../models/Student.js';
import Notification from '../models/Notification.js';
import { AuthRequest } from '../middleware/authMiddleware.js';

// Grade calculation helper
export function calculateGradeAndPoint(marks: number, maxMarks: number = 100) {
  const percentage = (marks / maxMarks) * 100;
  if (percentage >= 90) return { grade: 'A+', gradePoint: 4.0 };
  if (percentage >= 80) return { grade: 'A', gradePoint: 3.7 };
  if (percentage >= 75) return { grade: 'B+', gradePoint: 3.3 };
  if (percentage >= 70) return { grade: 'B', gradePoint: 3.0 };
  if (percentage >= 65) return { grade: 'C+', gradePoint: 2.7 };
  if (percentage >= 60) return { grade: 'C', gradePoint: 2.3 };
  if (percentage >= 50) return { grade: 'D', gradePoint: 2.0 };
  return { grade: 'F', gradePoint: 0.0 };
}

export const getResults = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { studentId, subject, exam, semester, published } = req.query;

    const query: any = {};
    if (studentId) query.student_id = studentId;
    if (subject) query.subject_id = subject;
    if (exam) query.exam_id = exam;
    if (semester) query.semester = Number(semester);
    if (published !== undefined) query.published = published === 'true';

    // If request user is a student, only show published results
    if (req.user && req.user.role === 'student') {
      query.published = true;
    }

    const results = await (Result as any).find(query).populate('student_id');
    res.json({ success: true, data: { results } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createResult = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { studentId, subject, exam, marks, maxMarks, semester, published } = req.body;

    if (!studentId || !subject || !exam || marks === undefined) {
      res.status(400).json({ success: false, message: 'Student, subject, exam, and marks are required.' });
      return;
    }

    const m = Number(marks);
    const maxM = Number(maxMarks) || 100;
    const { grade, gradePoint } = calculateGradeAndPoint(m, maxM);

    const result = await Result.create({
      student_id: studentId,
      subject_id: subject,
      exam_id: exam,
      marksObtained: m,
      totalMarks: maxM,
      grade,
      gradePoint,
      remarks: 'Recorded by faculty',
      enteredBy: req.user?.name || 'Faculty',
    });

    const studentObj = await (Student as any).findById(studentId);
    if (published && studentObj) {
      await (Notification as any).create({
        recipient: 'ALL',
        title: 'New Result Published',
        message: `Result published for ${studentObj.first_name} ${studentObj.last_name}: Grade ${grade}`,
        type: 'result_published',
      });
    }

    res.status(201).json({
      success: true,
      message: 'Result recorded successfully.',
      data: { result },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateResult = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await (Result as any).findById(req.params.id);
    if (!result) {
      res.status(404).json({ success: false, message: 'Result record not found.' });
      return;
    }

    if (req.body.marks !== undefined || req.body.maxMarks !== undefined) {
      const marks = req.body.marks !== undefined ? Number(req.body.marks) : result.marksObtained;
      const maxMarks = req.body.maxMarks !== undefined ? Number(req.body.maxMarks) : result.totalMarks;
      const calc = calculateGradeAndPoint(marks, maxMarks);
      result.marksObtained = marks;
      result.totalMarks = maxMarks;
      result.grade = calc.grade;
      result.gradePoint = calc.gradePoint;
    }

    if (req.body.remarks) result.remarks = req.body.remarks;

    await result.save();

    res.json({ success: true, message: 'Result updated successfully.', data: { result } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteResult = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await (Result as any).findByIdAndDelete(req.params.id);
    if (!result) {
      res.status(404).json({ success: false, message: 'Result record not found.' });
      return;
    }
    res.json({ success: true, message: 'Result deleted successfully.' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getStudentResultsAndGPA = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { studentId } = req.params;
    const student = await (Student as any).findById(studentId);
    if (!student) {
      res.status(404).json({ success: false, message: 'Student not found.' });
      return;
    }

    const results = await (Result as any).find({ student_id: studentId }).sort({ createdAt: 1 });

    let totalGradePoints = 0;
    let totalSubjects = results.length;

    results.forEach((r: any) => {
      totalGradePoints += r.gradePoint || 0;
    });

    const cgpa = totalSubjects > 0 ? (totalGradePoints / totalSubjects).toFixed(2) : '0.00';

    res.json({
      success: true,
      data: {
        student,
        results,
        cgpa: Number(cgpa),
        totalExams: totalSubjects,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
