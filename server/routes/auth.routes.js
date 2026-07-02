import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.model.js';

const router = express.Router();

// REGISTER
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password, role, studentClass } = req.body;
    const userCount = await User.countDocuments();

    if (userCount > 0) {
      const authHeader = req.headers.authorization || '';

      if (!authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Authentication required' });
      }

      const payload = jwt.verify(authHeader.slice(7), process.env.JWT_SECRET);
      if (payload.role !== 'admin') {
        return res.status(403).json({ error: 'Access denied' });
      }
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, phone, password: hashed, role, studentClass });

    await user.save();

    res.status(201).json({ message: 'User created successfully', user: { id: user._id, name, email, role } });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user._id, role: user.role, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({ 
      token, 
      user: { id: user._id, name: user.name, email: user.email, role: user.role, studentClass: user.studentClass } 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
