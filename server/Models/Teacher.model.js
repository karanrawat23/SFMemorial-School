import mongoose from 'mongoose';

const TeacherSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  qualification: { type: String },
  subjects: [{ type: String }],
  joiningDate: { type: Date, default: Date.now },
  salary: { type: Number, default: 0 },
  address: { type: String },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
  profilePic: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Teacher', TeacherSchema);