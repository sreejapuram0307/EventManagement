require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const eventRoutes = require('./routes/events');
const registrationRoutes = require('./routes/registrations');
const notificationRoutes = require('./routes/notifications');

const app = express();

// Allow requests from the React frontend
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

// Mount routes
// Flow: Request → Route → Controller logic → Mongoose → MongoDB → Response
app.use('/auth', authRoutes);
app.use('/events', eventRoutes);
app.use('/register', registrationRoutes);
app.use('/notifications', notificationRoutes);

// Health check
app.get('/', (req, res) => res.json({ status: 'College Event API running' }));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error' });
});

// Connect to MongoDB then start server
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
