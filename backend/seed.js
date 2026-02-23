require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin');
const Car = require('./models/Car');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding');

    // Clear existing seed data (optional - comment out to keep existing)
    await Admin.deleteMany({});
    await Car.deleteMany({});

    // Seed admin (password hashed by model pre-save)
    await Admin.create({
      username: 'admin',
      password: 'admin123'
    });
    console.log('Admin created: username=admin, password=admin123');

    // Seed sample cars
    await Car.insertMany([
      { name: 'Camry', brand: 'Toyota', pricePerDay: 45, available: true },
      { name: 'Civic', brand: 'Honda', pricePerDay: 40, available: true },
      { name: 'Accord', brand: 'Honda', pricePerDay: 50, available: true },
      { name: 'Corolla', brand: 'Toyota', pricePerDay: 38, available: true },
      { name: 'Altima', brand: 'Nissan', pricePerDay: 42, available: true }
    ]);
    console.log('Sample cars created (5 cars)');

    console.log('Seed completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seed();
