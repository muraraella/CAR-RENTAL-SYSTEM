import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';

function EditCar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [pricePerDay, setPricePerDay] = useState('');
  const [available, setAvailable] = useState(true);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const { data } = await API.get(`/cars/${id}`);
        setName(data.name);
        setBrand(data.brand);
        setPricePerDay(data.pricePerDay);
        setAvailable(data.available);
      } catch (err) {
        setError(err.response?.data?.message || 'Car not found');
      } finally {
        setLoading(false);
      }
    };
    fetchCar();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await API.put(`/cars/${id}`, {
        name: name.trim(),
        brand: brand.trim(),
        pricePerDay: Number(pricePerDay),
        available
      });
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="page-header">Loading...</p>;

  return (
    <div>
      <h1 className="page-header">Edit Car</h1>
      <form className="form-card" onSubmit={handleSubmit}>
        {error && <div className="alert alert-error">{error}</div>}
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Brand</label>
          <input
            type="text"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Price per day ($)</label>
          <input
            type="number"
            min="1"
            step="0.01"
            value={pricePerDay}
            onChange={(e) => setPricePerDay(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={available}
              onChange={(e) => setAvailable(e.target.checked)}
            />{' '}
            Available
          </label>
        </div>
        <button type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : 'Update Car'}
        </button>
        <button type="button" className="secondary" onClick={() => navigate('/admin')}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditCar;
