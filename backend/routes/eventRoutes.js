const express = require('express');
const router = express.Router();
const { getEvents, createEvent, deleteEvent } = require('../controllers/eventController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, getEvents);
router.post('/', protect, authorize('Admin', 'Faculty'), createEvent);
router.delete('/:id', protect, authorize('Admin', 'Faculty'), deleteEvent);

module.exports = router;
