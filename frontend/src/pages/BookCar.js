import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';

function BookCar() {
  const { carId } = useParams();
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [customerName, setCustomerName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const fetchCars = useCallback(async () => {
    try {
      const { data } = await API.get('/cars');
      setCars(data.filter((c) => c.available));
      if (!carId && data.length > 0) setSelectedCar(data[0]);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to load cars' });
    } finally {
      setLoading(false);
    }
  }, [carId]);

  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  useEffect(() => {
    if (carId && cars.length > 0) {
      const car = cars.find((c) => c._id === carId);
      setSelectedCar(car || null);
    }
  }, [carId, cars]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCar || !customerName.trim() || !startDate || !endDate) {
      setMessage({ type: 'error', text: 'Please fill all fields' });
      return;
    }
    setSubmitting(true);
    setMessage({ type: '', text: '' });
    try {
      await API.post('/bookings', {
        customerName: customerName.trim(),
        carId: selectedCar._id,
        startDate,
        endDate
      });
      setMessage({ type: 'success', text: 'Booking successful! Data saved in database.' });
      setCustomerName('');
      setStartDate('');
      setEndDate('');
      setSelectedCar(cars[0] || null);
      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || 'Booking failed'
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="page-header">Loading...</p>;

  return (
    <div>
      <h1 className="page-header">Book a Car</h1>
      <form className="form-card" onSubmit={handleSubmit}>
        {message.text && (
          <div className={`alert alert-${message.type === 'success' ? 'success' : 'error'}`}>
            {message.text}
          </div>
        )}
        <div className="form-group">
          <label>Car</label>
          <select
            value={selectedCar?._id || ''}
            onChange={(e) => setSelectedCar(cars.find((c) => c._id === e.target.value) || null)}
            required
          >
            <option value="">Select a car</option>
            {cars.map((car) => (
              <option key={car._id} value={car._id}>
                {car.name} – {car.brand} (${car.pricePerDay}/day)
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Your Name</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Customer name"
            required
          />
        </div>
        <div className="form-group">
          <label>Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>End Date</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Booking'}
        </button>
        <button type="button" className="secondary" onClick={() => navigate('/')}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default BookCar;
