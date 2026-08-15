import mongoose, { Schema, Document } from 'mongoose';

export interface IStudent extends Document {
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
  createdAt: Date;
  updatedAt: Date;
}

const StudentSchema: Schema = new Schema<IStudent>(
  {
    student_id: { type: String, required: true, unique: true, uppercase: true, trim: true },
    first_name: { type: String, required: true, trim: true },
    last_name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    date_of_birth: { type: String, required: true },
    gender: { type: String, enum: ['Male', 'Female', 'Other'], default: 'Male' },
    department: { type: String, required: true },
    course: { type: String, required: true },
    semester: { type: Number, required: true, default: 1 },
    year: { type: Number, required: true, default: 1 },
    admission_date: { type: String, required: true },
    address: { type: String, default: '' },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    postal_code: { type: String, default: '' },
    guardian_name: { type: String, default: '' },
    guardian_phone: { type: String, default: '' },
    status: { type: String, enum: ['Active', 'Inactive', 'Graduated', 'Suspended'], default: 'Active' },
    profile_photo: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.Student || mongoose.model<IStudent>('Student', StudentSchema);
