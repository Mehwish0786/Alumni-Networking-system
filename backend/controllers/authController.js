const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (_id) => {
  return jwt.sign({ id: _id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

exports.register = async (req, res) => {
  const { name, email, password, role, uniqueId, batch, company, jobTitle, linkedin, academicYear, allocatedClass } = req.body;
  try {
    // Check if user already exists
    const userExists = await User.findOne({ where: { email } });
    const idExists = await User.findOne({ where: { uniqueId } });

    if (userExists || idExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name, email, password, role, uniqueId, batch, company,
      jobTitle, linkedin, academicYear, allocatedClass,
      isApproved: role !== 'Alumni', // Alumni need admin approval
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isApproved: user.isApproved,
      allocatedClass: user.allocatedClass,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  const { uniqueId, password, role } = req.body;
  try {
    const user = await User.findOne({ where: { uniqueId, role } });

    if (user && (await user.matchPassword(password))) {
      if (!user.isApproved) {
        return res.status(403).json({ message: 'Your account is pending admin approval' });
      }
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        allocatedClass: user.allocatedClass,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
