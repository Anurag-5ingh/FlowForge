@echo off
title Workflow Management System

echo.
echo 🚀 Starting Workflow Management System...
echo This will start all services and open the browser automatically.
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if Java is installed
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Java is not installed. Please install Java 17+ first.
    pause
    exit /b 1
)

REM Check if Maven is installed
mvn -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Maven is not installed. Please install Maven first.
    pause
    exit /b 1
)

echo ✅ All prerequisites are installed!
echo.
echo 📦 Installing dependencies...

REM Install frontend dependencies if needed
if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
)

echo.
echo 🔧 Starting all services...
echo - Auth Service (Port 9001)
echo - Project Service (Port 9002)  
echo - Notification Service (Port 9003)
echo - React Frontend (Port 3000)
echo.
echo ⏱️  Please wait... Services are starting (this may take 30-60 seconds)
echo 🌐 Your browser will open automatically when ready!
echo.

REM Set environment variable to not auto-open browser initially
set BROWSER=none

REM Start all services
npm run dev

pause