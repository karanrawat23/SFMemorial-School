import express from 'express';
import Student from '../models/Student.model.js';
import Teacher from '../models/Teacher.model.js';

const router = express.Router();

router.get('/summary', async (req, res) => {
  try {
    const [studentCount, teacherCount, classCount] = await Promise.all([
      Student.countDocuments({ status: 'Active' }),
      Teacher.countDocuments({ status: 'Active' }),
      Student.distinct('class', { status: 'Active' }).then((classes) => classes.length)
    ]);

    res.status(200).json({
      students: studentCount,
      teachers: teacherCount,
      classes: classCount,
      years: 6
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
