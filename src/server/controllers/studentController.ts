import { Response } from 'express';
import Student from '../models/Student.js';
import AuditLog from '../models/AuditLog.js';
import { AuthRequest } from '../middleware/authMiddleware.js';

export const getStudents = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = (req.query.search as string) || '';
    const department = (req.query.department as string) || '';
    const course = (req.query.course as string) || '';
    const semester = req.query.semester ? parseInt(req.query.semester as string) : null;
    const year = req.query.year ? parseInt(req.query.year as string) : null;
    const status = (req.query.status as string) || '';
    const sortBy = (req.query.sortBy as string) || 'createdAt';
    const sortOrder = (req.query.sortOrder as string) === 'asc' ? 1 : -1;

    const query: any = {};

    if (search) {
      query.$or = [
        { student_id: { $regex: search, $options: 'i' } },
        { first_name: { $regex: search, $options: 'i' } },
        { last_name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
      ];
    }

    if (department) query.department = department;
    if (course) query.course = course;
    if (semester !== null && !isNaN(semester)) query.semester = semester;
    if (year !== null && !isNaN(year)) query.year = year;
    if (status) query.status = status;

    const total = await (Student as any).countDocuments(query);
    const students = await (Student as any)
      .find(query)
      .sort({ [sortBy]: sortOrder })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      success: true,
      data: {
        students,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit) || 1,
        },
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getStudentById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const student = await (Student as any).findById(req.params.id);
    if (!student) {
      res.status(404).json({ success: false, message: 'Student record not found.' });
      return;
    }
    res.json({ success: true, data: { student } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createStudent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      student_id,
      first_name,
      last_name,
      email,
      phone,
      date_of_birth,
      gender,
      department,
      course,
      semester,
      year,
      admission_date,
      address,
      city,
      state,
      postal_code,
      guardian_name,
      guardian_phone,
      status,
      profile_photo,
    } = req.body;

    // Validation
    if (!student_id || !first_name || !last_name || !email || !department || !course) {
      res.status(400).json({ success: false, message: 'Required student fields are missing.' });
      return;
    }

    const existingId = await (Student as any).findOne({ student_id: student_id.toUpperCase() });
    if (existingId) {
      res.status(409).json({ success: false, message: `Student ID '${student_id}' is already registered.` });
      return;
    }

    const existingEmail = await (Student as any).findOne({ email: email.toLowerCase() });
    if (existingEmail) {
      res.status(409).json({ success: false, message: `Email '${email}' is already in use by another student.` });
      return;
    }

    const student = await Student.create({
      student_id: student_id.toUpperCase(),
      first_name,
      last_name,
      email: email.toLowerCase(),
      phone: phone || '',
      date_of_birth: date_of_birth || new Date().toISOString().split('T')[0],
      gender: gender || 'Male',
      department,
      course,
      semester: Number(semester) || 1,
      year: Number(year) || 1,
      admission_date: admission_date || new Date().toISOString().split('T')[0],
      address,
      city,
      state,
      postal_code,
      guardian_name,
      guardian_phone,
      status: status || 'Active',
      profile_photo,
    });

    await AuditLog.create({
      user: req.user?._id,
      userName: req.user?.name || 'Admin',
      action: 'CREATE_STUDENT',
      entity: 'Student',
      entityId: student._id.toString(),
      metadata: { student_id: student.student_id, name: `${student.first_name} ${student.last_name}` },
    });

    res.status(201).json({
      success: true,
      message: 'Student created successfully.',
      data: { student },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateStudent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const student = await (Student as any).findById(req.params.id);
    if (!student) {
      res.status(404).json({ success: false, message: 'Student not found.' });
      return;
    }

    // Uniqueness checks if email or student_id changing
    if (req.body.student_id && req.body.student_id.toUpperCase() !== student.student_id) {
      const existingId = await (Student as any).findOne({ student_id: req.body.student_id.toUpperCase() });
      if (existingId) {
        res.status(409).json({ success: false, message: `Student ID '${req.body.student_id}' already exists.` });
        return;
      }
    }

    if (req.body.email && req.body.email.toLowerCase() !== student.email) {
      const existingEmail = await (Student as any).findOne({ email: req.body.email.toLowerCase() });
      if (existingEmail) {
        res.status(409).json({ success: false, message: `Email '${req.body.email}' already exists.` });
        return;
      }
    }

    Object.assign(student, req.body);
    if (req.body.student_id) student.student_id = req.body.student_id.toUpperCase();
    if (req.body.email) student.email = req.body.email.toLowerCase();

    await student.save();

    await AuditLog.create({
      user: req.user?._id,
      userName: req.user?.name || 'Admin',
      action: 'UPDATE_STUDENT',
      entity: 'Student',
      entityId: student._id.toString(),
    });

    res.json({
      success: true,
      message: 'Student updated successfully.',
      data: { student },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteStudent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const student = await (Student as any).findByIdAndDelete(req.params.id);
    if (!student) {
      res.status(404).json({ success: false, message: 'Student not found.' });
      return;
    }

    await AuditLog.create({
      user: req.user?._id,
      userName: req.user?.name || 'Admin',
      action: 'DELETE_STUDENT',
      entity: 'Student',
      entityId: req.params.id,
      metadata: { student_id: student.student_id },
    });

    res.json({
      success: true,
      message: `Student ${student.first_name} ${student.last_name} (${student.student_id}) deleted successfully.`,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const importStudentsCSV = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { studentsData } = req.body;
    if (!Array.isArray(studentsData) || studentsData.length === 0) {
      res.status(400).json({ success: false, message: 'No valid student records provided.' });
      return;
    }

    let successCount = 0;
    let failedCount = 0;
    const errors: string[] = [];

    for (const item of studentsData) {
      try {
        if (!item.student_id || !item.first_name || !item.last_name || !item.email) {
          failedCount++;
          errors.push(`Row missing required fields for ${item.first_name || item.student_id || 'unknown'}`);
          continue;
        }

        const exists = await (Student as any).findOne({
          $or: [{ student_id: item.student_id.toUpperCase() }, { email: item.email.toLowerCase() }],
        });

        if (exists) {
          failedCount++;
          errors.push(`Student ${item.student_id} / ${item.email} already exists.`);
          continue;
        }

        await Student.create({
          student_id: item.student_id.toUpperCase(),
          first_name: item.first_name,
          last_name: item.last_name,
          email: item.email.toLowerCase(),
          phone: item.phone || '+1 555-0000',
          date_of_birth: item.date_of_birth || '2003-01-01',
          gender: item.gender || 'Male',
          department: item.department || 'Computer Science',
          course: item.course || 'B.Tech CS',
          semester: Number(item.semester) || 1,
          year: Number(item.year) || 1,
          admission_date: item.admission_date || new Date().toISOString().split('T')[0],
          status: 'Active',
        });
        successCount++;
      } catch (err: any) {
        failedCount++;
        errors.push(`Error importing ${item.student_id}: ${err.message}`);
      }
    }

    res.json({
      success: true,
      message: `Import processed. ${successCount} imported successfully, ${failedCount} failed.`,
      data: { successCount, failedCount, errors },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
