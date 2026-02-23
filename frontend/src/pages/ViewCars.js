import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import CarCard from '../components/CarCard';

function ViewCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/cars');
      setCars(data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load cars');
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="page-header">Loading cars...</p>;
  if (error) return <p className="alert alert-error">{error}</p>;

  return (
    <div className="page-header">
      <h1>Available Cars</h1>
      {cars.length === 0 ? (
        <div className="empty-state">No cars listed yet.</div>
      ) : (
        <div className="card-grid">
          {cars.map((car) => (
            <CarCard key={car._id} car={car} showBookButton />
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewCars;
