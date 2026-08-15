import mongoose, { Schema, Document } from 'mongoose';

export interface IResult extends Document {
  student: mongoose.Types.ObjectId;
  subject: string;
  exam: string;
  marks: number;
  maxMarks: number;
  grade: string;
  gradePoint: number;
  semester: number;
  published: boolean;
  enteredBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ResultSchema: Schema = new Schema<IResult>(
  {
    student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    subject: { type: String, required: true },
    exam: { type: String, required: true },
    marks: { type: Number, required: true, min: 0 },
    maxMarks: { type: Number, required: true, default: 100 },
    grade: { type: String, required: true, default: 'F' },
    gradePoint: { type: Number, required: true, default: 0.0 },
    semester: { type: Number, required: true },
    published: { type: Boolean, default: true },
    enteredBy: { type: String, default: 'Admin' },
  },
  { timestamps: true }
);

export default mongoose.models.Result || mongoose.model<IResult>('Result', ResultSchema);
