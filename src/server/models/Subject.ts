import mongoose, { Schema, Document } from 'mongoose';

export interface ISubject extends Document {
  name: string;
  code: string;
  course: string;
  department: string;
  semester: number;
  credits: number;
  createdAt: Date;
  updatedAt: Date;
}

const SubjectSchema: Schema = new Schema<ISubject>(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    course: { type: String, required: true, trim: true },
    department: { type: String, default: '' },
    semester: { type: Number, required: true },
    credits: { type: Number, default: 3 },
  },
  { timestamps: true }
);

export default mongoose.models.Subject || mongoose.model<ISubject>('Subject', SubjectSchema);
