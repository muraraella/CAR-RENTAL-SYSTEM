import React, { useState } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import ViewCars from './pages/ViewCars';
import BookCar from './pages/BookCar';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AddCar from './pages/AddCar';
import EditCar from './pages/EditCar';

function App() {
  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem('adminLoggedIn') === 'true';
  });

  const handleAdminLogin = () => {
    sessionStorage.setItem('adminLoggedIn', 'true');
    setIsAdmin(true);
  };

  const handleAdminLogout = () => {
    sessionStorage.removeItem('adminLoggedIn');
    setIsAdmin(false);
  };

  return (
    <>
      <nav>
        <Link to="/">Car Rental</Link>
        <div>
          <Link to="/">View Cars</Link>
          <Link to="/book">Book Car</Link>
          {isAdmin ? (
            <>
              <Link to="/admin">Admin</Link>
              <button type="button" className="secondary" onClick={handleAdminLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/admin/login">Admin Login</Link>
          )}
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<ViewCars />} />
          <Route path="/book" element={<BookCar />} />
          <Route path="/book/:carId" element={<BookCar />} />
          <Route path="/admin/login" element={<AdminLogin onLogin={handleAdminLogin} />} />
          <Route
            path="/admin"
            element={isAdmin ? <AdminDashboard /> : <Navigate to="/admin/login" replace />}
          />
          <Route
            path="/admin/cars/new"
            element={isAdmin ? <AddCar /> : <Navigate to="/admin/login" replace />}
          />
          <Route
            path="/admin/cars/edit/:id"
            element={isAdmin ? <EditCar /> : <Navigate to="/admin/login" replace />}
          />
        </Routes>
      </main>
    </>
  );
}

export default App;
