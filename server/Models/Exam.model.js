import mongoose from 'mongoose';

const ExamSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., "Mid-Term", "Final"
  class: { type: String, required: true },
  subjects: [{ type: String }],
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  academicYear: { type: String, required: true },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Exam', ExamSchema);