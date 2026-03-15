const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, async (req, res) => {
  const jobs = await Job.find().populate('postedBy', 'name company');
  res.json(jobs);
});

router.post('/', protect, authorize('Alumni', 'Admin'), async (req, res) => {
  const { title, company, location, description, link } = req.body;
  const job = await Job.create({
    title, company, location, description, link, postedBy: req.user._id
  });
  res.status(201).json(job);
});

module.exports = router;
