import mongoose from 'mongoose';

const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  class: { type: String, required: true },
  section: { type: String, default: 'A' },
  rollNo: { type: Number },
  dob: { type: Date },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  guardianName: { type: String, required: true },
  guardianPhone: { type: String, required: true },
  guardianEmail: { type: String },
  address: { type: String },
  admissionDate: { type: Date, default: Date.now },
  feeBalance: { type: Number, default: 0 },
  status: { type: String, enum: ['Active', 'Inactive', 'Graduated'], default: 'Active' },
  profilePic: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Student', StudentSchema);