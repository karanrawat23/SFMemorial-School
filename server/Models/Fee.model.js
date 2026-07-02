import mongoose from 'mongoose';

const FeeSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  studentName: { type: String, required: true },
  class: { type: String, required: true },
  month: { type: String, required: true },
  year: { type: Number, required: true },
  amount: { type: Number, required: true },
  paidAmount: { type: Number, default: 0 },
  status: { type: String, enum: ['Paid', 'Pending', 'Partial'], default: 'Pending' },
  paymentDate: { type: Date },
  paymentMethod: { type: String, enum: ['Cash', 'Online', 'Cheque', 'Other'], default: 'Cash' },
  receiptId: { type: String, unique: true },
  remarks: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

// Generate receipt ID automatically
FeeSchema.pre('save', async function(next) {
  if (!this.receiptId) {
    const count = await mongoose.model('Fee').countDocuments();
    this.receiptId = `SF-${String(count + 1).padStart(4, '0')}-${new Date().getFullYear()}`;
  }
  next();
});

export default mongoose.model('Fee', FeeSchema);