# Employee CRUD Application - Start Script
# This script starts both backend and frontend servers

Write-Host "================================" -ForegroundColor Cyan
Write-Host "Starting Employee CRUD App" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check if dependencies are installed
if (-not (Test-Path "backend/node_modules")) {
    Write-Host "Backend dependencies not found. Please run install.ps1 first" -ForegroundColor Red
    exit 1
}

if (-not (Test-Path "frontend/node_modules")) {
    Write-Host "Frontend dependencies not found. Please run install.ps1 first" -ForegroundColor Red
    exit 1
}

Write-Host "Starting backend server on port 5000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm start"

Write-Host "Waiting for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

Write-Host "Starting frontend server on port 3000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm start"

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "Both servers are starting!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Backend:  http://localhost:5000" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Two terminal windows have been opened." -ForegroundColor Yellow
Write-Host "Close them to stop the servers." -ForegroundColor Yellow
