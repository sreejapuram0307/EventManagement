const mongoose = require('mongoose');

// Registration schema — links a student to an event
const registrationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  studentName: { type: String, required: true },
  studentEmail: { type: String, required: true },
  studentPhone: { type: String, default: '' },
}, { timestamps: true });

// Prevent duplicate registrations by email + event (works for both guests and logged-in users)
registrationSchema.index({ studentEmail: 1, event: 1 }, { unique: true });

module.exports = mongoose.model('Registration', registrationSchema);
