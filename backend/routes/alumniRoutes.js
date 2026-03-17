const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// Get all alumni (with pagination)
router.get('/all', protect, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const where = { role: 'Alumni', isApproved: true };
    if (req.user.role === 'Faculty' && req.user.allocatedClass) {
      where.allocatedClass = req.user.allocatedClass;
    }

    const { count: total, rows: alumni } = await User.findAndCountAll({
      where,
      attributes: { exclude: ['password'] },
      limit,
      offset,
      order: [['createdAt', 'DESC']],
    });

    res.json({
      alumni,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;