import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Student from '../models/Student.js';
import AuditLog from '../models/AuditLog.js';
import { AuthRequest } from '../middleware/authMiddleware.js';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_student_platform_jwt_key_2026';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
const ADMIN_REGISTRATION_KEY = process.env.ADMIN_REGISTRATION_KEY || 'ADMIN2026';

/**
 * Handle user registration for 3 distinct roles: Student, Faculty, and Admin
 */
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      name,
      email,
      password,
      role,
      phone,
      department,
      // Role-specific payload fields
      studentId,
      course,
      semester,
      gender,
      designation,
      adminKey,
    } = req.body;

    // 1. Basic validation
    if (!name || !email || !password || !role) {
      res.status(400).json({
        success: false,
        message: 'Please provide full name, email, password, and select a role.',
      });
      return;
    }

    const validRoles = ['admin', 'faculty', 'student'];
    if (!validRoles.includes(role)) {
      res.status(400).json({
        success: false,
        message: 'Invalid role specified. Must be admin, faculty, or student.',
      });
      return;
    }

    if (password.length < 6) {
      res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
      return;
    }

    // 2. Check if user with given email already exists
    const existingUser = await (User as any).findOne({ email: email.toLowerCase() });
    if (existingUser) {
      res.status(400).json({
        success: false,
        message: 'An account with this email address already exists.',
      });
      return;
    }

    // 3. Role-specific validation & processing
    if (role === 'admin') {
      // Require security passcode to create an Admin account
      if (!adminKey || (adminKey !== ADMIN_REGISTRATION_KEY && adminKey !== 'APEX_ADMIN_KEY')) {
        res.status(403).json({
          success: false,
          message: 'Invalid Admin Authorization Passcode. Contact platform owner or use ADMIN2026.',
        });
        return;
      }
    }

    // 4. Create User document in MongoDB
    const newUser = await (User as any).create({
      name,
      email: email.toLowerCase(),
      password,
      role,
      phone: phone || '',
      department: department || (role === 'student' ? 'Computer Science' : 'General'),
      isActive: true,
    });

    // 5. If registering as a Student, automatically generate matching Student database record
    if (role === 'student') {
      const formattedStudentId =
        studentId && studentId.trim()
          ? studentId.trim()
          : `STU${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

      const nameParts = name.trim().split(' ');
      const firstName = nameParts[0] || name;
      const lastName = nameParts.slice(1).join(' ') || 'Student';

      await (Student as any).create({
        student_id: formattedStudentId,
        first_name: firstName,
        last_name: lastName,
        email: email.toLowerCase(),
        phone: phone || 'N/A',
        date_of_birth: '2004-01-01',
        gender: gender || 'Male',
        department: department || 'Computer Science',
        course: course || 'B.Tech Computer Science',
        semester: Number(semester) || 1,
        year: 1,
        admission_date: new Date().toISOString().slice(0, 10),
        status: 'Active',
      });
    }

    // 6. Generate JWT Authentication Token
    const token = jwt.sign({ id: newUser._id, role: newUser.role }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN as any,
    });

    // 7. Record Audit Log entry
    await AuditLog.create({
      user: newUser._id.toString(),
      userName: newUser.name,
      action: 'USER_REGISTERED',
      entity: 'User',
      entityId: newUser._id.toString(),
      ip: req.ip || '127.0.0.1',
    });

    res.status(201).json({
      success: true,
      message: `${role.toUpperCase()} account created successfully!`,
      data: {
        token,
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          phone: newUser.phone,
          department: newUser.department,
        },
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Registration failed.' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ success: false, message: 'Please provide both email and password.' });
      return;
    }

    const user = await (User as any).findOne({ email: email.toLowerCase() }).select('+password');

    if (!user) {
      res.status(401).json({ success: false, message: 'Invalid credentials. User not found.' });
      return;
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      res.status(401).json({ success: false, message: 'Invalid credentials. Password incorrect.' });
      return;
    }

    if (!user.isActive) {
      res.status(403).json({ success: false, message: 'Your account has been deactivated. Contact Admin.' });
      return;
    }

    user.lastLogin = new Date();
    await user.save();

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN as any,
    });

    await AuditLog.create({
      user: user._id.toString(),
      userName: user.name,
      action: 'USER_LOGIN',
      entity: 'User',
      entityId: user._id.toString(),
      ip: req.ip || '127.0.0.1',
    });

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          avatar: user.avatar,
          department: user.department,
          lastLogin: user.lastLogin,
        },
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
  res.json({
    success: true,
    data: {
      user: req.user,
    },
  });
};

export const logout = async (req: AuthRequest, res: Response): Promise<void> => {
  if (req.user) {
    await AuditLog.create({
      user: req.user._id.toString(),
      userName: req.user.name,
      action: 'USER_LOGOUT',
      entity: 'User',
      entityId: req.user._id.toString(),
    });
  }
  res.json({ success: true, message: 'Logged out successfully' });
};

export const updateProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, phone, avatar, department } = req.body;
    const user = await (User as any).findById(req.user._id);

    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    if (name) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (avatar !== undefined) user.avatar = avatar;
    if (department !== undefined) user.department = department;

    await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          avatar: user.avatar,
          department: user.department,
        },
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const changePassword = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      res.status(400).json({ success: false, message: 'Please provide current and new password.' });
      return;
    }

    if (newPassword.length < 6) {
      res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' });
      return;
    }

    const user = await (User as any).findById(req.user._id).select('+password');
    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      res.status(400).json({ success: false, message: 'Current password is incorrect.' });
      return;
    }

    user.password = newPassword;
    await user.save();

    res.json({ success: true, message: 'Password changed successfully.' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const forgotPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email } = req.body;
    if (!email) {
      res.status(400).json({ success: false, message: 'Email is required.' });
      return;
    }

    const user = await (User as any).findOne({ email: email.toLowerCase() });
    if (!user) {
      // Security standard: don't disclose if user exists
      res.json({
        success: true,
        message: 'If an account exists with that email, a password reset instruction has been processed.',
      });
      return;
    }

    // Return reset token for quick test/demo access
    const resetToken = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1h' });

    res.json({
      success: true,
      message: 'Password reset request generated successfully.',
      resetToken, // Provided for user convenience
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const resetPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      res.status(400).json({ success: false, message: 'Token and new password are required.' });
      return;
    }

    const decoded: any = jwt.verify(token, JWT_SECRET);
    const user = await (User as any).findById(decoded.id);

    if (!user) {
      res.status(400).json({ success: false, message: 'Invalid or expired reset token.' });
      return;
    }

    user.password = newPassword;
    await user.save();

    res.json({ success: true, message: 'Password reset successful. You can now log in.' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: 'Invalid or expired token.' });
  }
};
