import mongoose, { Schema, Document } from 'mongoose';

export interface ISettings extends Document {
  institutionName: string;
  email: string;
  phone: string;
  address: string;
  attendanceThreshold: number;
  academicYear: string;
  allowStudentProfileEdit: boolean;
  enableNotifications: boolean;
  theme: string;
}

const SettingsSchema: Schema = new Schema<ISettings>(
  {
    institutionName: { type: String, default: 'Apex University & Institute of Technology' },
    email: { type: String, default: 'admin@apexuniversity.edu' },
    phone: { type: String, default: '+1 (555) 234-5678' },
    address: { type: String, default: '100 University Boulevard, Tech Campus' },
    attendanceThreshold: { type: Number, default: 75 },
    academicYear: { type: String, default: '2026-2027' },
    allowStudentProfileEdit: { type: Boolean, default: true },
    enableNotifications: { type: Boolean, default: true },
    theme: { type: String, default: 'light' },
  },
  { timestamps: true }
);

export default mongoose.models.Settings || mongoose.model<ISettings>('Settings', SettingsSchema);
