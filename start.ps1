# Workflow Management System Startup Script
# This script starts all backend services and the frontend in one command

Write-Host "🚀 Starting Workflow Management System..." -ForegroundColor Green
Write-Host "This will start all services and open the browser automatically." -ForegroundColor Yellow
Write-Host ""

# Check if Node.js is installed
try {
    $nodeVersion = node --version 2>$null
    Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed. Please install Node.js first." -ForegroundColor Red
    exit 1
}

# Check if Java is installed
try {
    $javaVersion = java -version 2>&1 | Select-String "version" | Select-Object -First 1
    Write-Host "✅ Java: $javaVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Java is not installed. Please install Java 17+ first." -ForegroundColor Red
    exit 1
}

# Check if Maven is installed
try {
    $mavenVersion = mvn -version 2>&1 | Select-String "Apache Maven" | Select-Object -First 1
    Write-Host "✅ Maven: $mavenVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Maven is not installed. Please install Maven first." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📦 Installing dependencies..." -ForegroundColor Blue

# Install frontend dependencies if needed
if (-not (Test-Path "frontend/node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    Set-Location frontend
    npm install
    Set-Location ..
}

Write-Host ""
Write-Host "🔧 Starting all services..." -ForegroundColor Blue
Write-Host "- Auth Service (Port 9001)" -ForegroundColor Cyan
Write-Host "- Project Service (Port 9002)" -ForegroundColor Magenta  
Write-Host "- Notification Service (Port 9003)" -ForegroundColor Green
Write-Host "- React Frontend (Port 3000)" -ForegroundColor Blue
Write-Host ""
Write-Host "⏱️  Please wait... Services are starting (this may take 30-60 seconds)" -ForegroundColor Yellow
Write-Host "🌐 Your browser will open automatically when ready!" -ForegroundColor Green
Write-Host ""

# Set environment variable to not auto-open browser initially
$env:BROWSER = "none"

# Start all services
npm run dev