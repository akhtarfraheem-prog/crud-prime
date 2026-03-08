# Employee CRUD Application

A full-stack CRUD application built with React, PrimeReact, Node.js, Express, and MySQL.

## Features

- Employee Dashboard with CRUD operations
- Create, Read, Update, Delete employees
- Modern UI with PrimeReact components
- RESTful API with Node.js and Express
- MySQL database for data persistence

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Installation

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure the database:
   - Update the `.env` file with your MySQL credentials
   - Create the database by running the SQL script in `database.sql`

4. Start the backend server:
   ```bash
   npm run dev
   ```
   The server will run on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   The app will open at http://localhost:3000

## Project Structure

```
crud-prime/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── employeeController.js
│   ├── routes/
│   │   └── employeeRoutes.js
│   ├── .env
│   ├── server.js
│   ├── database.sql
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── EmployeeDashboard.js
│   │   ├── services/
│   │   │   └── employeeService.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
└── README.md
```

## API Endpoints

- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

## Technologies Used

- **Frontend**: React, PrimeReact, Axios
- **Backend**: Node.js, Express
- **Database**: MySQL
- **Styling**: PrimeReact themes
