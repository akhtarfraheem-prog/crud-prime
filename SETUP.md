# Setup Instructions for Employee CRUD Application

## Prerequisites

Before you begin, ensure you have the following installed on your system:

1. **Node.js** (v14 or higher) - [Download Here](https://nodejs.org/)
2. **MySQL Server** (v5.7 or higher) - [Download Here](https://dev.mysql.com/downloads/mysql/)
3. **npm** (comes with Node.js) or **yarn**

## Step-by-Step Setup Guide

### 1. Database Setup

1. Open MySQL Command Line Client or MySQL Workbench
2. Run the SQL script to create the database:
   ```bash
   mysql -u root -p < backend/database.sql
   ```
   
   Or manually execute the SQL commands from `backend/database.sql` in your MySQL client

3. Verify the database was created:
   ```sql
   USE employee_db;
   SHOW TABLES;
   SELECT * FROM employees;
   ```

### 2. Backend Setup

Open a terminal in the project root directory:

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Configure environment variables
# Edit the .env file with your MySQL credentials:
# - DB_USER: Your MySQL username (default: root)
# - DB_PASSWORD: Your MySQL password
# - DB_NAME: Database name (default: employee_db)
# - DB_HOST: Database host (default: localhost)
# - DB_PORT: MySQL port (default: 3306)

# Start the backend server
npm start

# Or for development with auto-restart:
npm run dev
```

The backend server will start on **http://localhost:5000**

You should see:
```
Server is running on port 5000
Successfully connected to MySQL database
```

### 3. Frontend Setup

Open a **NEW** terminal window (keep the backend running):

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend will automatically open in your browser at **http://localhost:3000**

## Verifying the Setup

### Test Backend API

1. Open a browser or Postman
2. Test the API endpoint: `http://localhost:5000/api/employees`
3. You should see a JSON response with the sample employees

### Test Frontend

1. Browser should automatically open to `http://localhost:3000`
2. You should see the Employee Dashboard with a table of employees
3. Try the following operations:
   - **Create**: Click "New Employee" button
   - **Read**: View the employee list in the table
   - **Update**: Click the edit (pencil) icon on any employee
   - **Delete**: Click the delete (trash) icon on any employee

## Troubleshooting

### Backend Issues

**Problem**: Cannot connect to MySQL database
- **Solution**: 
  - Verify MySQL server is running
  - Check credentials in `.env` file
  - Ensure `employee_db` database exists

**Problem**: Port 5000 already in use
- **Solution**: 
  - Change PORT in `.env` file
  - Also update proxy in `frontend/package.json` if you change the port

### Frontend Issues

**Problem**: Cannot connect to backend
- **Solution**: 
  - Ensure backend server is running on port 5000
  - Check browser console for CORS errors
  - Verify proxy setting in `frontend/package.json`

**Problem**: Port 3000 already in use
- **Solution**: 
  - React will prompt you to use a different port (e.g., 3001)
  - Type 'Y' to accept

### Database Issues

**Problem**: Table doesn't exist
- **Solution**: 
  - Run the SQL script in `backend/database.sql`
  - Or manually create the table using MySQL Workbench

**Problem**: Duplicate email error when creating employee
- **Solution**: 
  - Email must be unique
  - Use a different email address

## Project Structure

```
crud-prime/
├── backend/                    # Node.js backend
│   ├── config/
│   │   └── db.js              # MySQL connection configuration
│   ├── controllers/
│   │   └── employeeController.js  # Business logic for CRUD operations
│   ├── routes/
│   │   └── employeeRoutes.js  # API route definitions
│   ├── .env                   # Environment variables (configure this!)
│   ├── .gitignore
│   ├── database.sql           # Database schema and sample data
│   ├── package.json
│   └── server.js              # Express server entry point
│
├── frontend/                   # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── EmployeeDashboard.js  # Main dashboard component
│   │   ├── services/
│   │   │   └── employeeService.js    # API service layer
│   │   ├── App.css            # Global styles
│   │   ├── App.js             # Root component
│   │   └── index.js           # React entry point
│   └── package.json
│
├── README.md                   # Project overview
└── SETUP.md                    # This file
```

## Features Implemented

✅ **Create** - Add new employees with complete information
✅ **Read** - View all employees in a paginated table
✅ **Update** - Edit existing employee information
✅ **Delete** - Remove employees with confirmation dialog
✅ **Search & Sort** - Built-in table features from PrimeReact
✅ **Validation** - Required field validation
✅ **Responsive Design** - Works on desktop and mobile
✅ **Toast Notifications** - User feedback for all operations
✅ **Loading States** - Visual feedback during API calls

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/:id` | Get employee by ID |
| POST | `/api/employees` | Create new employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |

## Technologies Used

### Backend
- Node.js
- Express.js
- MySQL2 (with promises)
- CORS
- dotenv
- body-parser

### Frontend
- React 18
- PrimeReact (UI components)
- PrimeIcons
- Axios (HTTP client)

## Next Steps

Once everything is running, you can:

1. **Customize the employee fields** - Add more fields in the database and forms
2. **Add authentication** - Implement user login/registration
3. **Add more features** - Search, filtering, export to Excel, etc.
4. **Deploy** - Host on platforms like Heroku, Vercel, or AWS
5. **Add more entities** - Create similar CRUD for departments, projects, etc.

## Need Help?

- Check the console logs in both terminal windows for error messages
- Verify all dependencies are installed correctly
- Ensure MySQL service is running
- Check that all ports (3000, 5000, 3306) are available

Happy coding! 🚀
