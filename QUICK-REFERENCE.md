# Quick Reference Guide

## Installation

```powershell
# Run the installation script
.\install.ps1
```

## Starting the Application

### Option 1: Automated (Windows)
```powershell
.\start-app.ps1
```

### Option 2: Manual

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

## Database Configuration

Edit `backend/.env` file:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=employee_db
DB_PORT=3306
PORT=5000
```

## Creating the Database

### Option 1: Command Line
```bash
mysql -u root -p < backend/database.sql
```

### Option 2: MySQL Workbench
1. Open MySQL Workbench
2. Connect to your MySQL server
3. Open `backend/database.sql`
4. Execute the script

## Using the Application

### Create Employee
1. Click "New Employee" button
2. Fill in the required fields (First Name, Last Name, Email)
3. Optional: Add phone, department, position, salary, join date
4. Click "Save"

### View Employees
- All employees are displayed in the table
- Use pagination at the bottom to navigate
- Click column headers to sort
- Use rows per page dropdown to change page size

### Edit Employee
1. Click the pencil (edit) icon on any employee row
2. Modify the information
3. Click "Save"

### Delete Employee
1. Click the trash (delete) icon on any employee row
2. Confirm the deletion in the dialog
3. Employee will be permanently removed

### Refresh Data
Click the "Refresh" button in the toolbar to reload the employee list

## API Testing

### Get All Employees
```bash
curl http://localhost:5000/api/employees
```

### Get Employee by ID
```bash
curl http://localhost:5000/api/employees/1
```

### Create Employee
```bash
curl -X POST http://localhost:5000/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "555-1234",
    "department": "IT",
    "position": "Developer",
    "salary": 75000,
    "joinDate": "2024-01-15"
  }'
```

### Update Employee
```bash
curl -X PUT http://localhost:5000/api/employees/1 \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "555-5678",
    "department": "IT",
    "position": "Senior Developer",
    "salary": 85000,
    "joinDate": "2024-01-15"
  }'
```

### Delete Employee
```bash
curl -X DELETE http://localhost:5000/api/employees/1
```

## Common Issues & Solutions

### Backend won't start
- Check if MySQL is running
- Verify `.env` file has correct credentials
- Ensure port 5000 is not in use
- Run `npm install` in backend folder

### Frontend won't start
- Ensure backend is running first
- Check if port 3000 is available
- Run `npm install` in frontend folder
- Clear browser cache

### Cannot create employee
- Check if email already exists (must be unique)
- Verify required fields are filled (firstName, lastName, email)
- Check backend console for error messages

### Database connection failed
- Verify MySQL service is running
- Check MySQL username and password in `.env`
- Ensure `employee_db` database exists
- Check MySQL port (default: 3306)

## File Structure

```
crud-prime/
├── backend/              # Server-side code
│   ├── config/          # Database configuration
│   ├── controllers/     # Request handlers
│   ├── routes/          # API routes
│   ├── .env            # Environment variables
│   └── server.js       # Entry point
│
├── frontend/            # Client-side code
│   └── src/
│       ├── components/  # React components
│       ├── services/    # API calls
│       └── App.js      # Main component
│
├── install.ps1         # Installation script
├── start-app.ps1       # Start script
├── SETUP.md           # Detailed setup guide
└── README.md          # Project overview
```

## PrimeReact Components Used

- **DataTable** - Display employee list
- **Dialog** - Create/Edit forms
- **Button** - Actions and toolbar
- **InputText** - Text input fields
- **InputNumber** - Salary input
- **Calendar** - Date picker
- **Toast** - Notifications
- **ConfirmDialog** - Delete confirmation
- **Toolbar** - Action bar

## Keyboard Shortcuts

- **Tab** - Navigate between form fields
- **Enter** - Submit form (when focused on input)
- **Esc** - Close dialog

## Tips & Tricks

1. **Quick Edit**: Double-click on a row (if implemented)
2. **Bulk Operations**: Select multiple rows with checkboxes
3. **Export Data**: Add export buttons for Excel/CSV
4. **Advanced Search**: Implement global filter for searching
5. **Responsive**: Works on mobile devices

## Development Commands

### Backend
```bash
npm start       # Start server
npm run dev     # Start with nodemon (auto-reload)
```

### Frontend
```bash
npm start       # Start dev server
npm run build   # Build for production
npm test        # Run tests
```

## Port Information

| Service | Port | URL |
|---------|------|-----|
| Frontend | 3000 | http://localhost:3000 |
| Backend | 5000 | http://localhost:5000 |
| MySQL | 3306 | localhost:3306 |

## Default MySQL Credentials

```
Host: localhost
User: root
Password: (empty or your MySQL password)
Database: employee_db
Port: 3306
```

## Production Deployment

### Backend
1. Set environment variables on hosting platform
2. Update CORS settings for production domain
3. Use process.env.NODE_ENV === 'production'

### Frontend
1. Update API URL in production
2. Run `npm run build`
3. Deploy build folder to hosting service

### Database
1. Use cloud MySQL service (AWS RDS, Azure MySQL, etc.)
2. Update connection credentials
3. Run database.sql on production database

## Support

For more detailed information:
- Read [SETUP.md](SETUP.md) for installation details
- Read [README.md](README.md) for project overview
- Check console logs for error messages
- Review browser Network tab for API issues
