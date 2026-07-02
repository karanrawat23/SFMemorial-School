import express from 'express';
import Fee from '../models/Fee.model.js';
import Student from '../models/Student.model.js';
import { authenticateAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

router.use(authenticateAdmin);

// GET all fees (with filters)
router.get('/', async (req, res) => {
  try {
    const { class: className, month, year, status } = req.query;
    let filter = {};
    
    if (className) filter.class = className;
    if (month) filter.month = month;
    if (year) filter.year = parseInt(year);
    if (status) filter.status = status;
    
    const fees = await Fee.find(filter)
      .populate('student', 'name guardianName guardianPhone')
      .sort({ createdAt: -1 });
    
    res.status(200).json(fees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET fee by student ID
router.get('/student/:studentId', async (req, res) => {
  try {
    const fees = await Fee.find({ student: req.params.studentId })
      .sort({ year: -1, month: -1 });
    res.status(200).json(fees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET fee summary (dashboard stats)
router.get('/summary', async (req, res) => {
  try {
    const totalFees = await Fee.aggregate([
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    
    const totalPaid = await Fee.aggregate([
      { $match: { status: 'Paid' } },
      { $group: { _id: null, total: { $sum: '$paidAmount' } } }
    ]);
    
    const totalPending = await Fee.aggregate([
      { $match: { status: 'Pending' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    
    res.status(200).json({
      totalFees: totalFees[0]?.total || 0,
      totalPaid: totalPaid[0]?.total || 0,
      totalPending: totalPending[0]?.total || 0,
      pendingCount: await Fee.countDocuments({ status: 'Pending' })
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CREATE fee record
router.post('/', async (req, res) => {
  try {
    const fee = new Fee(req.body);
    await fee.save();
    res.status(201).json({ message: 'Fee record created successfully', fee });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// UPDATE fee (make payment)
router.put('/:id', async (req, res) => {
  try {
    const { paidAmount, paymentMethod, remarks } = req.body;
    const fee = await Fee.findById(req.params.id);
    
    if (!fee) return res.status(404).json({ error: 'Fee record not found' });
    
    fee.paidAmount = paidAmount || fee.amount;
    fee.status = fee.paidAmount >= fee.amount ? 'Paid' : 'Partial';
    fee.paymentDate = new Date();
    fee.paymentMethod = paymentMethod || fee.paymentMethod;
    fee.remarks = remarks || fee.remarks;
    
    await fee.save();
    res.status(200).json({ message: 'Payment recorded successfully', fee });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE fee record
router.delete('/:id', async (req, res) => {
  try {
    await Fee.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Fee record deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET monthly fee report
router.get('/report/monthly', async (req, res) => {
  try {
    const { month, year } = req.query;
    const report = await Fee.aggregate([
      { $match: { month, year: parseInt(year) } },
      { $group: {
          _id: '$class',
          total: { $sum: '$amount' },
          paid: { $sum: { $cond: [{ $eq: ['$status', 'Paid'] }, '$amount', 0] } },
          pending: { $sum: { $cond: [{ $eq: ['$status', 'Pending'] }, '$amount', 0] } }
        }
      }
    ]);
    res.status(200).json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
