const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/alumni', protect, async (req, res) => {
  const alumni = await User.find({ role: 'Alumni', isApproved: true }).select('-password');
  res.json(alumni);
});

router.get('/pending', protect, authorize('Admin'), async (req, res) => {
  const pending = await User.find({ role: 'Alumni', isApproved: false }).select('-password');
  res.json(pending);
});

router.put('/approve/:id', protect, authorize('Admin'), async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    user.isApproved = true;
    await user.save();
    res.json({ message: 'User approved' });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

router.get('/stats', protect, authorize('Admin'), async (req, res) => {
  const totalStudents = await User.countDocuments({ role: 'Student' });
  const totalAlumni = await User.countDocuments({ role: 'Alumni' });
  const totalFaculty = await User.countDocuments({ role: 'Faculty' });
  res.json({ totalStudents, totalAlumni, totalFaculty });
});

module.exports = router;
