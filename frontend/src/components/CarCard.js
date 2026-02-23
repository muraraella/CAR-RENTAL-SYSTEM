import React from 'react';
import { Link } from 'react-router-dom';

function CarCard({ car, showBookButton = true, onDelete, isAdmin }) {
  return (
    <div className="card">
      <h3>{car.name}</h3>
      <p className="brand">{car.brand}</p>
      <p className="price">${car.pricePerDay} / day</p>
      <span className={`badge badge-${car.available ? 'available' : 'unavailable'}`}>
        {car.available ? 'Available' : 'Unavailable'}
      </span>
      <div style={{ marginTop: '1rem' }}>
        {showBookButton && car.available && (
          <Link to={`/book/${car._id}`} className="btn">
            Book
          </Link>
        )}
        {isAdmin && (
          <>
            <Link to={`/admin/cars/edit/${car._id}`} className="btn secondary">
              Edit
            </Link>
            <button type="button" className="danger" onClick={() => onDelete(car._id)}>
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default CarCard;
