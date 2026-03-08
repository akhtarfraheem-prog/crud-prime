# Employee CRUD Application - Quick Start Script
# This script will install dependencies for both backend and frontend

Write-Host "================================" -ForegroundColor Cyan
Write-Host "Employee CRUD Application Setup" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking prerequisites..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Node.js is installed: $nodeVersion" -ForegroundColor Green

# Install backend dependencies
Write-Host ""
Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
Set-Location -Path "backend"
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to install backend dependencies!" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Backend dependencies installed successfully" -ForegroundColor Green
Set-Location -Path ".."

# Install frontend dependencies
Write-Host ""
Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
Set-Location -Path "frontend"
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to install frontend dependencies!" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Frontend dependencies installed successfully" -ForegroundColor Green
Set-Location -Path ".."

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "Setup completed successfully! ✓" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Configure MySQL database:" -ForegroundColor White
Write-Host "   - Update backend/.env file with your MySQL credentials" -ForegroundColor Gray
Write-Host "   - Run the SQL script: mysql -u root -p < backend/database.sql" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Start the backend server:" -ForegroundColor White
Write-Host "   cd backend" -ForegroundColor Gray
Write-Host "   npm start" -ForegroundColor Gray
Write-Host ""
Write-Host "3. In a new terminal, start the frontend:" -ForegroundColor White
Write-Host "   cd frontend" -ForegroundColor Gray
Write-Host "   npm start" -ForegroundColor Gray
Write-Host ""
Write-Host "Or use the 'start-app.ps1' script to run both servers simultaneously" -ForegroundColor Cyan
Write-Host ""
Write-Host "For detailed instructions, see SETUP.md" -ForegroundColor Yellow
