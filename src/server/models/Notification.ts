import mongoose, { Schema, Document } from 'mongoose';

export interface INotification extends Document {
  recipient?: string; // User ID, email, 'ALL', or role like 'admin', 'student'
  title: string;
  message: string;
  type: 'attendance_warning' | 'result_published' | 'exam_reminder' | 'system' | 'admission';
  read: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const NotificationSchema: Schema = new Schema<INotification>(
  {
    recipient: { type: String, default: 'ALL' },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ['attendance_warning', 'result_published', 'exam_reminder', 'system', 'admission'],
      default: 'system',
    },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.Notification || mongoose.model<INotification>('Notification', NotificationSchema);
