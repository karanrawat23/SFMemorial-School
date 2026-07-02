import mongoose from 'mongoose';

const NoticeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  targetAudience: { 
    type: String, 
    enum: ['all', 'parents', 'students', 'teachers', 'class1', 'class2', 'class3', 'class4', 'class5', 'class6'],
    default: 'all'
  },
  isPinned: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Notice', NoticeSchema);