const mongoose = require("mongoose");

const AlumniSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  batch: {
    type: String,
    required: true
  },

  company: {
    type: String
  },

  designation: {
    type: String
  },

  location: {
    type: String
  }

});

module.exports = mongoose.model("Alumni", AlumniSchema);