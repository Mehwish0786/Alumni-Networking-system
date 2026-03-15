const express = require('express');
const router = express.Router();

const User = require('../models/User');

// Get all alumni
router.get('/all', async (req, res) => {

  try {

    const alumni = await User.find({ role: "Alumni" });

    res.json(alumni);

  } catch (error) {

    res.status(500).json({ message: "Server Error" });

  }

});

module.exports = router;