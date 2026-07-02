import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import studentRoutes from './routes/student.routes.js';
import noticeRoutes from './routes/notice.routes.js';
import attendanceRoutes from './routes/attendance.routes.js';
import teacherRoutes from './routes/teacher.routes.js';
import feeRoutes from './routes/fee.routes.js';
import studentPortalRoutes from './routes/studentPortal.routes.js';
import statsRoutes from './routes/stats.routes.js';

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/fees', feeRoutes);
app.use('/api/portal', studentPortalRoutes);
app.use('/api/stats', statsRoutes);

// Test API
app.get('/', (req, res) => res.send('S.F. Memorial API is running 🏔️'));

// DB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected');
    app.listen(process.env.PORT, () => console.log(`🚀 Server running on port ${process.env.PORT}`));
  })
  .catch(err => console.log('❌ DB Error:', err));
