import express from 'express';
import Attendance from '../models/Attendance.model.js';
import Student from '../models/Student.model.js';
import { authenticateAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

router.use(authenticateAdmin);

// GET attendance for a class on a specific date
router.get('/', async (req, res) => {
  try {
    const { class: className, date } = req.query;
    if (!className || !date) {
      return res.status(400).json({ error: 'Class and date are required' });
    }

    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);

    const attendance = await Attendance.find({
      class: className,
      date: { $gte: startDate, $lte: endDate }
    }).populate('student', 'name guardianName');

    // Get all students in this class
    const students = await Student.find({ class: className, status: 'Active' });

    // Merge data
    const result = students.map(student => {
      const record = attendance.find(a => a.student._id.toString() === student._id.toString());
      return {
        studentId: student._id,
        name: student.name,
        guardianName: student.guardianName,
        status: record ? record.status : 'Not Marked',
        attendanceId: record ? record._id : null
      };
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// MARK or UPDATE attendance
router.post('/', async (req, res) => {
  try {
    const { studentId, class: className, date, status, markedBy } = req.body;

    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);

    const attendance = await Attendance.findOneAndUpdate(
      { student: studentId, date: startDate },
      { student: studentId, class: className, date: startDate, status, markedBy },
      { upsert: true, new: true }
    );

    res.status(200).json({ message: 'Attendance marked successfully', attendance });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET student-wise attendance report
router.get('/report/:studentId', async (req, res) => {
  try {
    const { studentId } = req.params;
    const attendance = await Attendance.find({ student: studentId }).sort({ date: -1 });
    
    const totalDays = attendance.length;
    const presentDays = attendance.filter(a => a.status === 'Present').length;
    const absentDays = attendance.filter(a => a.status === 'Absent').length;
    const halfDays = attendance.filter(a => a.status === 'Half Day').length;
    const percentage = totalDays > 0 ? Math.round((presentDays + halfDays * 0.5) / totalDays * 100) : 0;

    res.status(200).json({
      studentId,
      totalDays,
      presentDays,
      absentDays,
      halfDays,
      percentage,
      records: attendance
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
