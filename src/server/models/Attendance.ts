import mongoose, { Schema, Document } from 'mongoose';

export interface IAttendance extends Document {
  student: mongoose.Types.ObjectId;
  date: string; // YYYY-MM-DD
  subject: string;
  status: 'present' | 'absent' | 'late';
  markedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AttendanceSchema: Schema = new Schema<IAttendance>(
  {
    student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    date: { type: String, required: true },
    subject: { type: String, required: true },
    status: { type: String, enum: ['present', 'absent', 'late'], required: true },
    markedBy: { type: String, default: 'System' },
  },
  { timestamps: true }
);

// Prevent duplicate attendance records for the same student/date/subject
AttendanceSchema.index({ student: 1, date: 1, subject: 1 }, { unique: true });

export default mongoose.models.Attendance || mongoose.model<IAttendance>('Attendance', AttendanceSchema);
