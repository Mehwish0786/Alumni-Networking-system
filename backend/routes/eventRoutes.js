const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, async (req, res) => {
  const events = await Event.find().populate('organizedBy', 'name');
  res.json(events);
});

router.post('/', protect, authorize('Admin', 'Faculty'), async (req, res) => {
  const { title, description, date, location, type } = req.body;
  const event = await Event.create({
    title, description, date, location, type, organizedBy: req.user._id
  });
  res.status(201).json(event);
});

router.delete('/:id', protect, authorize('Admin'), async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ message: 'Event removed' });
});

module.exports = router;
