import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import CarCard from '../components/CarCard';

function AdminDashboard() {
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [carsRes, bookingsRes] = await Promise.all([
        API.get('/cars'),
        API.get('/bookings')
      ]);
      setCars(carsRes.data);
      setBookings(bookingsRes.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCar = async (id) => {
    if (!window.confirm('Delete this car?')) return;
    try {
      await API.delete(`/cars/${id}`);
      setCars((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  if (loading) return <p className="page-header">Loading...</p>;
  if (error) return <p className="alert alert-error">{error}</p>;

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <h1>Admin – All Cars</h1>
        <Link to="/admin/cars/new" className="btn">Add Car</Link>
      </div>

      <div className="card-grid">
        {cars.map((car) => (
          <CarCard
            key={car._id}
            car={car}
            showBookButton={false}
            isAdmin
            onDelete={handleDeleteCar}
          />
        ))}
      </div>

      {cars.length === 0 && (
        <div className="empty-state">
          No cars yet. <Link to="/admin/cars/new">Add a car</Link>.
        </div>
      )}

      <div style={{ marginTop: '2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Recent Bookings</h2>
        {bookings.length === 0 ? (
          <div className="empty-state">No bookings yet.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Car</th>
                <th>Start</th>
                <th>End</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td>{b.customerName}</td>
                  <td>{b.carId?.name || b.carId || '-'}</td>
                  <td>{new Date(b.startDate).toLocaleDateString()}</td>
                  <td>{new Date(b.endDate).toLocaleDateString()}</td>
                  <td>${b.totalPrice}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
