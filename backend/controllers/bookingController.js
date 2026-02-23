const Booking = require('../models/Booking');
const Car = require('../models/Car');

// POST book a car
exports.createBooking = async (req, res) => {
  try {
    const { customerName, carId, startDate, endDate } = req.body;

    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }
    if (!car.available) {
      return res.status(400).json({ message: 'Car is not available' });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) || 1;
    const totalPrice = days * car.pricePerDay;

    const booking = new Booking({
      customerName,
      carId,
      startDate: start,
      endDate: end,
      totalPrice
    });
    await booking.save();

    // Optionally mark car as unavailable (or keep available for multiple bookings - per spec we just save booking)
    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET all bookings
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate('carId', 'name brand pricePerDay');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
