const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/authMiddleware');

// GET approved alumni
router.get('/alumni', protect, async (req, res) => {
  try {
    const alumni = await User.findAll({
      where: { role: 'Alumni', isApproved: true },
      attributes: { exclude: ['password'] },
    });
    res.json(alumni);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET pending alumni approvals (Admin only)
router.get('/pending', protect, authorize('Admin'), async (req, res) => {
  try {
    const pending = await User.findAll({
      where: { role: 'Alumni', isApproved: false },
      attributes: { exclude: ['password'] },
    });
    res.json(pending);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// APPROVE a user (Admin only)
router.put('/approve/:id', protect, authorize('Admin'), async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (user) {
      user.isApproved = true;
      await user.save();
      res.json({ message: 'User approved' });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// REJECT / delete a user (Admin only)
router.delete('/reject/:id', protect, authorize('Admin'), async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (user) {
      await user.destroy();
      res.json({ message: 'User rejected' });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET students (Admin sees all, Faculty sees their class)
router.get('/students', protect, authorize('Admin', 'Faculty'), async (req, res) => {
  try {
    const where = { role: 'Student' };
    if (req.user.role === 'Faculty' && req.user.allocatedClass) {
      where.allocatedClass = req.user.allocatedClass;
    }
    const students = await User.findAll({
      where,
      attributes: { exclude: ['password'] },
    });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET stats
router.get('/stats', protect, authorize('Admin', 'Faculty'), async (req, res) => {
  try {
    const studentWhere = { role: 'Student' };
    if (req.user.role === 'Faculty' && req.user.allocatedClass) {
      studentWhere.allocatedClass = req.user.allocatedClass;
    }
    const totalStudents = await User.count({ where: studentWhere });
    const totalAlumni = await User.count({ where: { role: 'Alumni' } });
    const totalFaculty = await User.count({ where: { role: 'Faculty' } });
    res.json({ totalStudents, totalAlumni, totalFaculty });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET eligible chat users
router.get('/chat-users', protect, async (req, res) => {
  try {
    const roleMap = {
      Student: ['Faculty', 'Alumni'],
      Faculty: ['Student', 'Alumni'],
      Alumni:  ['Student', 'Faculty'],
      Admin:   ['Student', 'Faculty', 'Alumni', 'Admin'],
    };
    const allowedRoles = roleMap[req.user.role] || [];

    const users = await User.findAll({
      where: {
        _id: { [Op.ne]: req.user._id },
        isApproved: true,
        role: { [Op.in]: allowedRoles },
      },
      attributes: ['_id', 'name', 'role', 'department', 'profileImage', 'company', 'jobTitle'],
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching chat users' });
  }
});

// UPDATE own profile
router.put('/profile', protect, async (req, res) => {
  try {
    const user = await User.findByPk(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.name = req.body.name || user.name;
    user.bio = req.body.bio !== undefined ? req.body.bio : user.bio;
    user.profileImage = req.body.profileImage || user.profileImage;

    if (user.role === 'Alumni') {
      user.company = req.body.company || user.company;
      user.jobTitle = req.body.jobTitle || user.jobTitle;
      user.linkedin = req.body.linkedin || user.linkedin;
    }

    if (req.body.password) {
      user.password = req.body.password;
    }

    await user.save();

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      bio: user.bio,
      profileImage: user.profileImage,
      company: user.company,
      jobTitle: user.jobTitle,
      linkedin: user.linkedin,
      batch: user.batch,
      token: req.headers.authorization.split(' ')[1],
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
