const express = require('express');
const Notification = require('../models/Notification');
const Registration = require('../models/Registration');
const Event = require('../models/Event');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /notifications — fetch all notifications for logged-in user
// Also auto-generates reminders for events happening within 24 hours
router.get('/', protect, async (req, res) => {
  try {
    // Check for upcoming events the user registered for and auto-create reminders
    const now = new Date();
    const in24h = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    const upcomingRegs = await Registration.find({ user: req.user._id })
      .populate('event');

    for (const reg of upcomingRegs) {
      if (!reg.event) continue;
      const eventDate = new Date(reg.event.date);
      // If event is within next 24 hours, create a reminder if not already created
      if (eventDate > now && eventDate <= in24h) {
        const exists = await Notification.findOne({ user: req.user._id, event: reg.event._id });
        if (!exists) {
          await Notification.create({
            user: req.user._id,
            event: reg.event._id,
            message: `Reminder: "${reg.event.title}" is happening tomorrow at ${reg.event.location}!`,
          });
        }
      }
    }

    const notifications = await Notification.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20);

    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /notifications/read-all — mark all as read
router.put('/read-all', protect, async (req, res) => {
  try {
    await Notification.updateMany({ user: req.user._id, read: false }, { read: true });
    res.json({ message: 'All marked as read' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /notifications/:id/read — mark single notification as read
router.put('/:id/read', protect, async (req, res) => {
  try {
    await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { read: true }
    );
    res.json({ message: 'Marked as read' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
