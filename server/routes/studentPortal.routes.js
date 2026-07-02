import express from 'express';
import Student from '../models/Student.model.js';
import Attendance from '../models/Attendance.model.js';
import Fee from '../models/Fee.model.js';
import Exam from '../models/Exam.model.js';
import Result from '../models/Result.model.js';
import Document from '../models/Document.model.js';
import jwt from 'jsonwebtoken';
import {
  authenticateAdmin,
  authenticateStudent,
  ensureStudentOwnsResource
} from '../middleware/auth.middleware.js';

const router = express.Router();

// STUDENT LOGIN (by Roll No + DOB)
router.post('/login', async (req, res) => {
  try {
    const { rollNo, dob } = req.body;
    const student = await Student.findOne({ rollNo });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    
    const studentDob = new Date(student.dob).toISOString().split('T')[0];
    if (studentDob !== dob) return res.status(401).json({ error: 'Invalid credentials' });
    
    res.status(200).json({ 
      message: 'Login successful', 
      token: jwt.sign(
        { id: student._id.toString(), role: 'student', rollNo: student.rollNo },
        process.env.JWT_SECRET,
        { expiresIn: '12h' }
      ),
      student: {
        id: student._id,
        name: student.name,
        class: student.class,
        rollNo: student.rollNo
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET STUDENT DASHBOARD
router.get('/dashboard/:studentId', authenticateStudent, ensureStudentOwnsResource, async (req, res) => {
  try {
    const student = await Student.findById(req.params.studentId);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    
    // Attendance
    const attendance = await Attendance.find({ student: student._id });
    const totalDays = attendance.length;
    const presentDays = attendance.filter(a => a.status === 'Present').length;
    const absentDays = attendance.filter(a => a.status === 'Absent').length;
    const halfDays = attendance.filter(a => a.status === 'Half Day').length;
    const attendancePercentage = totalDays > 0 ? Math.round((presentDays + halfDays * 0.5) / totalDays * 100) : 0;
    
    // Fees
    const fees = await Fee.find({ student: student._id });
    const totalFees = fees.reduce((sum, f) => sum + f.amount, 0);
    const paidFees = fees.filter(f => f.status === 'Paid').reduce((sum, f) => sum + f.amount, 0);
    const pendingFees = fees.filter(f => f.status === 'Pending').reduce((sum, f) => sum + f.amount, 0);
    
    // Results
    const results = await Result.find({ student: student._id }).populate('exam', 'name class academicYear');
    
    // Documents
    const documents = await Document.find({ student: student._id });
    
    res.status(200).json({
      student: {
        name: student.name,
        class: student.class,
        rollNo: student.rollNo,
        guardianName: student.guardianName,
        guardianPhone: student.guardianPhone,
        address: student.address
      },
      attendance: { totalDays, presentDays, absentDays, halfDays, percentage: attendancePercentage },
      fees: { totalFees, paidFees, pendingFees, pendingCount: fees.filter(f => f.status === 'Pending').length },
      results,
      documents
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET EXAM LIST
router.get('/exams', async (req, res) => {
  try {
    const exams = await Exam.find({ isActive: true }).sort({ startDate: 1 });
    res.status(200).json(exams);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET STUDENT ADMIT CARD
router.get('/admit-card/:studentId/:examId', authenticateStudent, ensureStudentOwnsResource, async (req, res) => {
  try {
    const student = await Student.findById(req.params.studentId);
    const exam = await Exam.findById(req.params.examId);
    if (!student || !exam) return res.status(404).json({ error: 'Not found' });
    
    res.status(200).json({
      student: {
        name: student.name,
        class: student.class,
        rollNo: student.rollNo,
        guardianName: student.guardianName
      },
      exam,
      status: 'Eligible'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET STUDENT RESULTS
router.get('/results/:studentId', authenticateStudent, ensureStudentOwnsResource, async (req, res) => {
  try {
    const results = await Result.find({ student: req.params.studentId })
      .populate('exam', 'name class academicYear subjects');
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET STUDENT DOCUMENTS
router.get('/documents/:studentId', authenticateStudent, ensureStudentOwnsResource, async (req, res) => {
  try {
    const documents = await Document.find({ student: req.params.studentId });
    res.status(200).json(documents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CREATE DOCUMENT
router.post('/documents', authenticateAdmin, async (req, res) => {
  try {
    const document = new Document(req.body);
    await document.save();
    res.status(201).json({ message: 'Document uploaded successfully', document });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE DOCUMENT
router.delete('/documents/:id', authenticateAdmin, async (req, res) => {
  try {
    await Document.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Document deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
