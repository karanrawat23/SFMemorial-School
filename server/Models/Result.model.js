import mongoose from 'mongoose';

const ResultSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
  marks: [{
    subject: { type: String, required: true },
    obtained: { type: Number, required: true },
    total: { type: Number, required: true }
  }],
  totalObtained: { type: Number },
  totalMarks: { type: Number },
  percentage: { type: Number },
  grade: { type: String },
  result: { type: String, enum: ['Pass', 'Fail'], default: 'Pass' },
  remarks: { type: String }
}, { timestamps: true });

export default mongoose.model('Result', ResultSchema);