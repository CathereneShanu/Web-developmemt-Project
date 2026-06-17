# Blood Bank Management System

This workspace contains a full-stack Blood Bank Management System.

## Overview

- Frontend: React + Vite + Bootstrap + React Router + Axios
- Backend: Node.js + Express + MySQL
- Features: admin authentication, donor management, blood inventory, request tracking, dashboard stats, contact page.

## Getting Started

### Backend

1. Create `server/.env` from `server/.env.example`.
2. Configure your MySQL database credentials.
3. Run the SQL script in MySQL:

```sql
SOURCE server/database/init.sql;
```

4. Install dependencies and start the backend:

```bash
cd server
npm install
npm run dev
```

### Frontend

1. Create `blood-bank-frontend/.env` from `blood-bank-frontend/.env.example`.
2. Install dependencies and start the frontend:

```bash
cd blood-bank-frontend
npm install
npm run dev
```

Open the site at the local Vite URL shown in the terminal.

## Default Admin Credentials

- Email: `admin@bloodbank.com`
- Password: `admin123`

## API Summary

- `POST /api/auth/login`
- `GET /api/donors`
- `POST /api/donors`
- `PUT /api/donors/:id`
- `DELETE /api/donors/:id`
- `GET /api/inventory`
- `POST /api/inventory`
- `PUT /api/inventory/:id`
- `DELETE /api/inventory/:id`
- `GET /api/requests`
- `POST /api/requests`
- `PUT /api/requests/:id`
- `DELETE /api/requests/:id`
- `GET /api/dashboard/statistics`
