const express = require('express');
const Registration = require('../models/Registration');
const Event = require('../models/Event');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// POST /register — student registers for an event
// Uses optional auth — attaches user._id if logged in, otherwise guest
router.post('/', async (req, res, next) => {
  // Try to decode token if present, but don't block if missing
  const jwt = require('jsonwebtoken');
  const User = require('../models/User');
  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer ')) {
    try {
      const decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
    } catch { /* token invalid — continue as guest */ }
  }
  next();
}, async (req, res) => {
  const { eventId, studentName, studentEmail, studentPhone } = req.body;
  if (!eventId || !studentName || !studentEmail)
    return res.status(400).json({ message: 'eventId, studentName, studentEmail are required' });

  try {
    // Verify event exists
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    // Check capacity
    const count = await Registration.countDocuments({ event: eventId });
    if (count >= event.capacity)
      return res.status(409).json({ message: 'Event is at full capacity' });

    // Check for duplicate by email + event (guest registration without auth)
    const duplicate = await Registration.findOne({ studentEmail, event: eventId });
    if (duplicate)
      return res.status(409).json({ message: 'You are already registered for this event' });

    const reg = await Registration.create({
      user: req.user?._id || null,
      event: eventId,
      studentName,
      studentEmail,
      studentPhone: studentPhone || '',
    });

    res.status(201).json({ message: 'Registration successful', registration: reg });
  } catch (err) {
    // Mongoose duplicate key error
    if (err.code === 11000)
      return res.status(409).json({ message: 'Already registered for this event' });
    res.status(500).json({ message: err.message });
  }
});

// GET /register/my — student views their own registered events
// Matches by user._id (logged-in registrations) OR by email (guest registrations)
router.get('/my', protect, async (req, res) => {
  try {
    const regs = await Registration.find({
      $or: [
        { user: req.user._id },
        { studentEmail: req.user.email },
      ]
    })
      .populate('event')
      .sort({ createdAt: -1 });
    res.json(regs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /register — admin views all registrations
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const regs = await Registration.find().populate('event', 'title date');
    res.json(regs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /register/event/:eventId — admin views registrations for a specific event
router.get('/event/:eventId', protect, adminOnly, async (req, res) => {
  try {
    const regs = await Registration.find({ event: req.params.eventId });
    res.json(regs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
