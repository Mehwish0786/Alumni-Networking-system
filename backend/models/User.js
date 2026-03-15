const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    required: true, 
    enum: ['Student', 'Faculty', 'Alumni', 'Admin'] 
  },
  uniqueId: { type: String, required: true, unique: true }, // Reg No, Faculty ID, or Admin ID
  department: { type: String, default: 'Information Technology' },
  isApproved: { type: Boolean, default: function() {
    return this.role !== 'Alumni'; // Alumni need approval, others don't for this demo
  }},
  // Alumni specific
  batch: String,
  company: String,
  jobTitle: String,
  linkedin: String,
  // Student specific
  academicYear: String,
  createdAt: { type: Date, default: Date.now }
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
