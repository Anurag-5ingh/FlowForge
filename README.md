# 🔥 FlowForge
*Where workflows are forged into productivity*

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://reactjs.org/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.1.0-6DB33F?logo=springboot)](https://spring.io/projects/spring-boot)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?logo=sqlite)](https://sqlite.org/)

A comprehensive microservices-based workflow management system with a modern React frontend and Spring Boot backend services. FlowForge provides project management, task tracking, user management, and real-time notifications.

## ✨ Features

### 🚀 Frontend (React 19 + TypeScript)
- **Modern UI** - Material-UI v7 with responsive design
- **Project Management** - Create, view, edit projects with progress tracking
- **Task Management** - Full CRUD operations with status tracking
- **User Management** - Admin panel for managing users and roles
- **Real-time Notifications** - Notification center with priority levels
- **API Testing Dashboard** - Built-in REST client for testing services
- **Service Health Monitoring** - Real-time health checks
- **Error Handling** - Error boundaries and toast notifications
- **Offline-First** - Graceful fallbacks when services are unavailable

### ⚙️ Backend Services
- **Auth Service** (Port 9001) - JWT authentication and user management with SQLite
- **Project Service** (Port 9002) - Project and task management
- **Notification Service** (Port 9003) - Real-time notifications

## 🚦 Quick Start

### Prerequisites
- **Java**: JDK 17 or higher
- **Maven**: 3.9 or higher  
- **Node.js**: 18+ and npm
- **SQLite**: Auto-created by backend services

### 🎯 One-Command Startup

**Option 1: Simple Batch File (Windows - Most Reliable)**
```bash
start-simple.bat
```

**Option 2: NPM Command (All platforms)**
```bash
npm install
npm start
```

### 📋 Manual Startup (Most Reliable)

1. **Start Backend Services** (3 separate terminals):
   ```bash
   # Terminal 1 - Auth Service
   cd backend/auth-service && mvn spring-boot:run
   
   # Terminal 2 - Project Service  
   cd backend/project-service && mvn spring-boot:run
   
   # Terminal 3 - Notification Service
   cd backend/notification-service && mvn spring-boot:run
   ```

2. **Start Frontend** (4th terminal):
   ```bash
   cd frontend && npm install && npm start
   ```

### 🌐 Access Points
- **Frontend**: http://localhost:3000
- **Auth API**: http://localhost:9001/api/auth/users
- **Project API**: http://localhost:9002/
- **Notification API**: http://localhost:9003/

## 🎯 Demo Credentials

### Pre-configured Users:
- **Admin**: `admin` / `admin123`
- **User**: `john` / `john123`
- **User**: `jane` / `jane123`

### Test Registration:
- Visit: http://localhost:3000/signup
- Use any new username/email/password (min 6 chars)
- New users are stored in SQLite database

## 🏗 Architecture

```
FlowForge Architecture

Frontend (React 19 + TypeScript)  :3000
    ├── Error Boundaries & Toast Notifications
    ├── Real-time Health Monitoring  
    ├── Offline-First Design
    └── API Integration
        ├── Auth Service      :9001 (SQLite)
        ├── Project Service   :9002  
        └── Notification Service :9003
```

### Technology Stack
- **Frontend**: React 19, TypeScript, Material-UI v7, Axios
- **Backend**: Spring Boot 3.1, Java 17, SQLite, JWT
- **Tools**: Maven, npm, Git
- **Testing**: React Testing Library, JUnit
- **CI/CD**: GitHub Actions

## 📱 What FlowForge Offers

### 🎛 Dashboard
- Service health monitoring with real-time status
- User statistics and system metrics
- Quick navigation to key features
- System status overview

### 📋 Project Management
- Visual project overview with progress tracking
- Task management with status workflows (TODO → IN_PROGRESS → COMPLETED)
- Priority levels and due date management
- Team collaboration features

### 👥 User Management
- Secure authentication with JWT tokens
- Role-based access (Admin/User)
- User registration with SQLite persistence
- Admin panel for user management

### 🔔 Notification System
- Real-time notifications for task updates
- Priority-based notification system
- Notification history and management
- Toast notifications for user feedback

### 🧪 API Testing Dashboard
- Built-in REST client (like Postman)
- Test all microservices from one interface
- Real-time service health monitoring
- Request/response inspection

## 🛠 Development

### Project Structure
```
FlowForge/
├── frontend/                 # React 19 + TypeScript app
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── contexts/        # React contexts (Auth, Notifications)
│   │   ├── pages/           # Application pages
│   │   └── utils/           # Utility functions
│   └── package.json
├── backend/
│   ├── auth-service/        # Authentication microservice
│   ├── project-service/     # Project management microservice
│   ├── notification-service/# Notification microservice
│   └── common-dto/          # Shared DTOs
├── .github/workflows/       # GitHub Actions CI/CD
└── README.md
```

### Local Development
```bash
# Install dependencies
npm run install-all

# Start development environment
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

## 🔍 Troubleshooting

### "Login failed. Please check if the server is running"
1. Verify services are running: `netstat -ano | findstr "9001 9002 9003 3000"`
2. Test auth service: `curl http://localhost:9001/api/auth/users`
3. Check browser console (F12) for errors

### "Registration failed. Please try again"
1. Ensure auth service (port 9001) is running
2. Use unique username/email
3. Password must be at least 6 characters
4. Check browser console for specific errors

### Services Won't Start
1. Check for port conflicts
2. Ensure Java 17+ and Maven are installed
3. Kill existing processes: `taskkill /f /im java.exe /im node.exe`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with React 19 and Spring Boot 3.1
- Material-UI for the beautiful component library
- SQLite for lightweight database storage
- Spring Security for authentication

---

**FlowForge** - Forging the future of workflow management! 🔥