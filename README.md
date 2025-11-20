# Wedding Booking Platform

## Prerequisites
- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)

## Setup & Run

### 1. Install Dependencies
Install all dependencies from the root directory:
```bash
npm install
```

This will install dependencies for both backend and frontend workspaces using npm workspaces.

### 2. Configure Environment Variables
Create a `.env` file in the `backend/` directory:
```bash
cd backend
cp .env.example .env
```

Edit the `.env` file with your database credentials:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/wedding_booking
PORT=5000
JWT_SECRET=your-secret-key-change-this-in-production
```

### 3. Create Database
Create a PostgreSQL database:
```sql
CREATE DATABASE wedding_booking;
```

### 4. Seed Database
Seed the database with sample data:
```bash
npm run seed
```

### 5. Start Development Server
Run both backend and frontend concurrently:
```bash
npm run dev
```

The application will be available at:
- Backend API: http://localhost:5000
- Frontend App: http://localhost:5173

### Alternative: Run Backend and Frontend Separately

**Backend only:**
```bash
npm run start:backend
```

**Frontend only:**
```bash
npm run start:frontend
```

## Project Structure
```
wedding-booking-platform/
├── backend/          # Node.js API (Express + Sequelize + PostgreSQL)
│   ├── config/       # Database configuration
│   ├── controllers/  # Route handlers
│   ├── models/       # Sequelize models
│   ├── routes/       # API routes
│   └── server.js     # Entry point
├── frontend/         # React App (Vite + React Router)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── ...
│   └── ...
├── node_modules/     # Shared dependencies (monorepo)
└── package.json      # Root configuration with workspaces
```

## Features
-   **User Auth**: Register/Login for Couples and Vendors
-   **Vendor Search**: Filter by category, location, and name
-   **Vendor Details**: View packages and pricing
-   **Booking Request**: POC booking flow

## Technology Stack
- **Backend**: Node.js, Express.js, Sequelize ORM, PostgreSQL
- **Frontend**: React, React Router, Vite, Tailwind CSS
- **Monorepo**: npm workspaces
