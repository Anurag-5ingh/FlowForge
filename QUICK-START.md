# 🚀 Quick Start Guide - Windows

## ✅ Step-by-Step Manual Startup (Most Reliable)

### 1. Open 4 PowerShell/Command Prompt Windows

### 2. Start Backend Services (in this order):

**Window 1 - Auth Service:**
```cmd
cd C:\projects\workflow-mgmt\backend\auth-service
mvn spring-boot:run
```
*Wait for: "Started AuthServiceApplication"*

**Window 2 - Project Service:**
```cmd
cd C:\projects\workflow-mgmt\backend\project-service
mvn spring-boot:run
```
*Wait for: "Started ProjectServiceApplication"*

**Window 3 - Notification Service:**
```cmd
cd C:\projects\workflow-mgmt\backend\notification-service
mvn spring-boot:run
```
*Wait for: "Started NotificationServiceApplication"*

### 3. Start Frontend

**Window 4 - React Frontend:**
```cmd
cd C:\projects\workflow-mgmt\frontend
npm start
```
*Your browser should open automatically to http://localhost:3000*

---

## 🎯 Demo Login Credentials

### Pre-configured Users:
- **Admin**: `admin` / `admin123`
- **User**: `john` / `john123`
- **User**: `jane` / `jane123`

### Test Registration:
- Visit: http://localhost:3000/signup
- Use any new username/email/password (min 6 chars)

---

## 🔍 Troubleshooting

### "Login failed. Please check if the server is running"
1. **Check if services are running:**
   ```cmd
   netstat -ano | findstr "9001 9002 9003 3000"
   ```
   You should see all 4 ports listening.

2. **Test auth service directly:**
   ```cmd
   curl http://localhost:9001/api/auth/users
   ```
   Should return JSON with user list.

3. **Check browser console (F12)** for error messages.

### "Registration failed. Please try again"
1. Make sure auth service (port 9001) is running
2. Try different username/email (must be unique)
3. Password must be at least 6 characters
4. Check browser console for specific errors

### Services Won't Start
1. **Port conflict**: Check if ports are in use
   ```cmd
   netstat -ano | findstr "9001\|9002\|9003\|3000"
   ```
2. **Kill existing processes:**
   ```cmd
   taskkill /f /im java.exe
   taskkill /f /im node.exe
   ```
3. **Prerequisites check:**
   - Java 17+: `java -version`
   - Maven: `mvn -version`
   - Node.js: `node -v`

---

## ⚡ Quick Service Status Check

**All services running correctly when you see:**
- ✅ Port 9001: Auth Service (SQLite database)
- ✅ Port 9002: Project Service  
- ✅ Port 9003: Notification Service
- ✅ Port 3000: React Frontend

**Test URLs:**
- Frontend: http://localhost:3000
- Auth API: http://localhost:9001/api/auth/users
- Project API: http://localhost:9002/
- Notification API: http://localhost:9003/

---

## 📱 What to Expect

1. **Dashboard**: Service health, user stats, quick actions
2. **Login/Signup**: Working authentication with SQLite storage
3. **Projects**: Mock project data with task management
4. **Users**: Admin panel for user management
5. **API Tester**: Built-in tool to test all services
6. **Notifications**: Real-time notification center

**Everything should work even if backend services aren't running** - the frontend gracefully falls back to mock data!