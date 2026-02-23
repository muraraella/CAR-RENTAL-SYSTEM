# Car Rental System

Full-stack car rental: **React** frontend, **Node + Express** backend, **MongoDB** database.

## Project Structure

```
car-rental-system/
├── backend/          # Express API
│   ├── server.js
│   ├── models/       # Admin, Car, Booking
│   ├── routes/       # /api/auth, /api/cars, /api/bookings
│   ├── seed.js       # Seed admin + sample cars (no register)
│   ├── controllers/
│   └── config/       # MongoDB connection
└── frontend/         # React app
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   └── api/
    └── public/
```

## Prerequisites

- Node.js
- MongoDB running locally (e.g. `mongodb://localhost:27017`)

## Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env   # edit .env if needed (PORT, MONGO_URI)
npm run seed           # create admin + sample cars (run once)
npm run dev            # or npm start
```

Server runs at **http://localhost:5000**.

**Seed data (no registration):** `npm run seed` creates one admin (username: **admin**, password: **admin123**) and 5 sample cars. Admins are seed-only; there is no sign-up.

### Frontend

```bash
cd frontend
npm install
npm start
```

App runs at **http://localhost:3000**.

## Environment

**Backend `.env`:**

- `PORT=5000`
- `MONGO_URI=mongodb://localhost:27017/carRental`

## API Endpoints

| Method | Endpoint           | Description        |
|--------|--------------------|--------------------|
| POST   | /api/auth/login    | Admin login (no register) |
| GET    | /api/cars          | Get all cars       |
| GET    | /api/cars/:id      | Get one car        |
| POST   | /api/cars          | Add car (Admin)    |
| PUT    | /api/cars/:id      | Update car         |
| DELETE | /api/cars/:id      | Delete car         |
| POST   | /api/bookings      | Create booking     |
| GET    | /api/bookings      | Get all bookings   |

## User Flows

- **Customer:** View cars → Book car (name, dates) → Booking saved in MongoDB.
- **Admin:** Login via API (seed admin: **admin** / **admin123**) → Add / Edit / Delete cars → View all cars and bookings. No registration; admins come from seed only.

## Flow Diagram

```
Frontend (React) → Backend API (Express) → Database (MongoDB)
```
