import mongoose from 'mongoose';

const DocumentSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  title: { type: String, required: true },
  type: { type: String, enum: ['Admit Card', 'Report Card', 'Exam Form', 'Certificate', 'Other'], required: true },
  fileUrl: { type: String, required: true },
  fileType: { type: String },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isVerified: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Document', DocumentSchema);