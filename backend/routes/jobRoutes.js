const express = require('express');
const router = express.Router();
const { getJobs, createJob } = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, getJobs);
router.post('/', protect, authorize('Alumni', 'Admin', 'Faculty'), createJob);

module.exports = router;
