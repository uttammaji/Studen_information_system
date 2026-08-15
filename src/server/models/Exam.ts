import mongoose, { Schema, Document } from 'mongoose';

export interface IExam extends Document {
  title?: string;
  name?: string;
  type: 'Midterm' | 'Final' | 'Quiz' | 'Assignment' | 'Practical';
  date?: string;
  startDate?: string;
  endDate?: string;
  semester: number;
  year?: number;
  course?: string;
  subjects: string[];
  status: 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';
  createdAt: Date;
  updatedAt: Date;
}

const ExamSchema: Schema = new Schema<IExam>(
  {
    title: { type: String, trim: true, default: '' },
    name: { type: String, trim: true, default: '' },
    type: { type: String, enum: ['Midterm', 'Final', 'Quiz', 'Assignment', 'Practical'], required: true },
    date: { type: String, default: '' },
    startDate: { type: String, default: '' },
    endDate: { type: String, default: '' },
    semester: { type: Number, required: true, default: 1 },
    year: { type: Number, default: new Date().getFullYear() },
    course: { type: String, default: '' },
    subjects: [{ type: String }],
    status: { type: String, enum: ['Upcoming', 'Ongoing', 'Completed', 'Cancelled'], default: 'Upcoming' },
  },
  { timestamps: true }
);

export default mongoose.models.Exam || mongoose.model<IExam>('Exam', ExamSchema);
