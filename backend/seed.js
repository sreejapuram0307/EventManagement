require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Event = require('./models/Event');
const Registration = require('./models/Registration');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // Clear existing data
  await User.deleteMany();
  await Event.deleteMany();
  await Registration.deleteMany();

  // Create admin user (password will be hashed by pre-save hook)
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@college.edu',
    password: 'admin123',
    role: 'admin',
  });

  // Create sample student
  await User.create({
    name: 'Jane Student',
    email: 'jane@college.edu',
    password: 'student123',
    role: 'student',
  });

  // Create 2 sample events
  await Event.create([
    {
      title: 'Annual Tech Fest 2026',
      date: new Date('2026-05-15T10:00:00'),
      location: 'Main Auditorium, Block A',
      description: 'A celebration of technology and innovation featuring workshops, hackathons, and guest speakers from top tech companies.',
      capacity: 200,
      imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
      createdBy: admin._id,
    },
    {
      title: 'Cultural Night 2026',
      date: new Date('2026-06-20T18:00:00'),
      location: 'Open Air Theatre',
      description: 'An evening of music, dance, and art performances by students from all departments. Food stalls and exhibitions included.',
      capacity: 500,
      imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800',
      createdBy: admin._id,
    },
  ]);

  console.log('Seed complete!');
  console.log('Admin login → email: admin@college.edu | password: admin123');
  console.log('Student login → email: jane@college.edu | password: student123');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
