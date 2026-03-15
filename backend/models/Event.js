const mongoose = require('mongoose');

const eventSchema = mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  location: { type: String, required: true },
  type: { type: String, enum: ['Meetup', 'Tech Talk', 'Workshop', 'Reunion'], default: 'Meetup' },
  image: { type: String, default: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800' },
  organizedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', eventSchema);
