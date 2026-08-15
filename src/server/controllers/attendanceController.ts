import { Response } from 'express';
import Attendance from '../models/Attendance.js';
import Student from '../models/Student.js';
import Notification from '../models/Notification.js';
import Settings from '../models/Settings.js';
import { AuthRequest } from '../middleware/authMiddleware.js';

export const getAttendance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { date, subject, department, course, semester, studentId } = req.query;

    const query: any = {};
    if (date) query.date = date;
    if (subject) query.subject = subject;

    let records = await (Attendance as any).find(query).populate('student_id');

    if (studentId) {
      records = records.filter((rec: any) => rec.student_id && rec.student_id._id.toString() === studentId);
    }
    if (department) {
      records = records.filter((rec: any) => rec.student_id && rec.student_id.department === department);
    }
    if (course) {
      records = records.filter((rec: any) => rec.student_id && rec.student_id.course === course);
    }
    if (semester) {
      records = records.filter((rec: any) => rec.student_id && rec.student_id.semester === Number(semester));
    }

    res.json({ success: true, data: { attendance: records } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const saveBulkAttendance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { date, subject, attendanceList } = req.body;
    // attendanceList: Array<{ studentId: string, status: 'present'|'absent'|'late' }>

    if (!date || !subject || !Array.isArray(attendanceList)) {
      res.status(400).json({ success: false, message: 'Date, subject, and attendance list are required.' });
      return;
    }

    const operations = attendanceList.map((item) => ({
      updateOne: {
        filter: { student_id: item.studentId, date, subject },
        update: {
          $set: {
            status: item.status,
            markedBy: req.user?.name || 'Faculty',
          },
        },
        upsert: true,
      },
    }));

    await (Attendance as any).bulkWrite(operations);

    // Check attendance threshold for low attendance warning notifications
    const settings = (await (Settings as any).findOne()) || { attendanceThreshold: 75 };
    const threshold = settings.attendanceThreshold || 75;

    // Async check low attendance students for warning notifications
    for (const item of attendanceList) {
      if (item.status === 'absent') {
        const total = await (Attendance as any).countDocuments({ student_id: item.studentId });
        const presentCount = await (Attendance as any).countDocuments({ student_id: item.studentId, status: { $in: ['present', 'late'] } });
        const percentage = total > 0 ? (presentCount / total) * 100 : 100;

        if (percentage < threshold) {
          const studentObj = await (Student as any).findById(item.studentId);
          if (studentObj) {
            await (Notification as any).create({
              recipient: 'ALL',
              title: 'Low Attendance Warning',
              message: `Student ${studentObj.first_name} ${studentObj.last_name} (${studentObj.student_id}) attendance dropped to ${percentage.toFixed(1)}% (below threshold ${threshold}%).`,
              type: 'attendance_warning',
            });
          }
        }
      }
    }

    res.json({
      success: true,
      message: `Attendance for ${attendanceList.length} students saved successfully for ${date} (${subject}).`,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getStudentAttendanceHistory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { studentId } = req.params;
    const records = await (Attendance as any).find({ student_id: studentId }).sort({ date: -1 });

    const total = records.length;
    const present = records.filter((r: any) => r.status === 'present').length;
    const late = records.filter((r: any) => r.status === 'late').length;
    const absent = records.filter((r: any) => r.status === 'absent').length;

    const percentage = total > 0 ? (((present + late) / total) * 100).toFixed(1) : '100.0';

    res.json({
      success: true,
      data: {
        records,
        summary: {
          total,
          present,
          late,
          absent,
          percentage: Number(percentage),
        },
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
