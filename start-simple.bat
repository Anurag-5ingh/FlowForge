@echo off
title Workflow Management System - Simple Startup

echo.
echo 🚀 Starting Workflow Management System (Simple Mode)
echo This will start services one by one and then open the browser.
echo.

REM Check prerequisites
call :checkPrereqs
if %errorlevel% neq 0 exit /b 1

echo.
echo 📦 Installing frontend dependencies if needed...
if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
)

echo.
echo 🔧 Starting backend services...
echo.

REM Start auth service in background
echo Starting Auth Service (Port 9001)...
start "Auth Service" cmd /k "cd backend\auth-service && mvn spring-boot:run"
timeout /t 15 /nobreak >nul

REM Start project service in background  
echo Starting Project Service (Port 9002)...
start "Project Service" cmd /k "cd backend\project-service && mvn spring-boot:run"
timeout /t 10 /nobreak >nul

REM Start notification service in background
echo Starting Notification Service (Port 9003)...
start "Notification Service" cmd /k "cd backend\notification-service && mvn spring-boot:run"
timeout /t 10 /nobreak >nul

echo.
echo ⏱️  Waiting for services to fully start...
timeout /t 15 /nobreak >nul

echo.
echo 🌐 Starting frontend and opening browser...
cd frontend
set BROWSER=default
start "Frontend" cmd /k "npm start"

echo.
echo ✅ All services are starting up!
echo.
echo 📍 Service URLs:
echo   - Frontend: http://localhost:3000
echo   - Auth Service: http://localhost:9001
echo   - Project Service: http://localhost:9002  
echo   - Notification Service: http://localhost:9003
echo.
echo 👤 Demo Login:
echo   Username: admin
echo   Password: admin123
echo.
echo Press any key to exit this window (services will keep running)
pause >nul
exit

:checkPrereqs
echo Checking prerequisites...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    exit /b 1
)

java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Java is not installed. Please install Java 17+ first.
    exit /b 1
)

mvn -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Maven is not installed. Please install Maven first.
    exit /b 1
)

echo ✅ All prerequisites are installed!
exit /b 0