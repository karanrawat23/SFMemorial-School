import express from 'express';
import Notice from '../models/Notice.model.js';
import { authenticateAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

// GET Active Notices (for homepage)
router.get('/', async (req, res) => {
  try {
    const notices = await Notice.find({ isActive: true })
      .sort({ isPinned: -1, createdAt: -1 })
      .limit(10);
    res.status(200).json(notices);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.use(authenticateAdmin);

// CREATE Notice
router.post('/', async (req, res) => {
  try {
    const notice = new Notice(req.body);
    await notice.save();
    res.status(201).json({ message: 'Notice published successfully', notice });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET All Notices (Admin)
router.get('/all', async (req, res) => {
  try {
    const notices = await Notice.find().sort({ createdAt: -1 });
    res.status(200).json(notices);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE Notice
router.put('/:id', async (req, res) => {
  try {
    const notice = await Notice.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!notice) return res.status(404).json({ error: 'Notice not found' });
    res.status(200).json({ message: 'Notice updated', notice });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE Notice
router.delete('/:id', async (req, res) => {
  try {
    await Notice.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Notice deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Toggle Pin
router.patch('/:id/toggle-pin', async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (!notice) return res.status(404).json({ error: 'Notice not found' });
    notice.isPinned = !notice.isPinned;
    await notice.save();
    res.status(200).json({ message: 'Pin toggled', notice });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
