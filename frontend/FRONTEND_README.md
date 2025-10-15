# Workflow Management System - Frontend

A modern React 19 + TypeScript frontend for the Workflow Management System, built with Material-UI and featuring comprehensive project and task management capabilities.

## 🚀 Features

### ✅ **Core Functionality**
- **Authentication System** - JWT-based authentication with role-based access control
- **Project Management** - Create, view, edit, and manage projects with progress tracking
- **Task Management** - Full CRUD operations for tasks with status tracking and assignments
- **User Management** - Admin panel for managing users and roles
- **Notification Center** - Real-time notifications with priority levels and mark-as-read functionality
- **API Testing Dashboard** - Built-in REST client for testing all microservices
- **Service Health Monitoring** - Real-time health checks and status monitoring

### 🛠 **Technical Features**
- **React 19** with TypeScript for type safety
- **Material-UI v7** for consistent design system
- **Error Boundaries** for graceful error handling
- **Toast Notifications** for user feedback
- **Loading States** with skeleton screens
- **Responsive Design** that works on all devices
- **Offline-First** approach with graceful fallbacks to mock data

## 📁 Project Structure

```
frontend/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── ErrorBoundary/  # Error handling component
│   │   ├── Layout/         # Main application layout
│   │   ├── Loading/        # Loading state components
│   │   ├── NotificationCenter/  # Notification dropdown
│   │   └── ProtectedRoute/ # Authentication guard
│   ├── contexts/           # React contexts
│   │   ├── AuthContext.tsx # Authentication state management
│   │   └── NotificationContext.tsx # Toast notifications
│   ├── pages/              # Page components
│   │   ├── ApiTester/      # API testing interface
│   │   ├── Auth/           # Authentication pages
│   │   ├── Dashboard/      # Main dashboard
│   │   ├── Projects/       # Project management
│   │   └── Users/          # User management
│   ├── App.tsx             # Root component
│   └── index.tsx           # Application entry point
├── .github/workflows/      # CI/CD pipelines
└── package.json           # Dependencies and scripts
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Backend services running (optional - has mock data fallbacks)

### Installation
1. Clone the repository:
```bash
git clone <repository-url>
cd workflow-mgmt/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Demo Credentials
- **Admin**: `admin` / `admin123`
- **User**: `john` / `john123` or `jane` / `jane123`

## 📋 Available Scripts

### Development
- `npm start` - Start development server
- `npm test` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler check

### Production
- `npm run build` - Create production build
- `npm run preview` - Preview production build locally

## 🏗 Architecture Overview

### State Management
- **React Context** for global state (Auth, Notifications)
- **Local State** with useState/useEffect for component-specific state
- **Custom Hooks** for reusable logic

### Error Handling
- **Error Boundaries** catch React component errors
- **Try-catch blocks** for async operations
- **Graceful fallbacks** to mock data when services are unavailable
- **Toast notifications** for user-friendly error messages

### Loading States
- **Circular Progress** for general loading
- **Linear Progress** for operations with progress
- **Skeleton Loading** for content that's loading
- **Fullscreen Loading** for page-level operations

### Notification System
- **Toast notifications** for immediate feedback
- **Notification center** for historical notifications
- **Priority levels** (High, Medium, Low)
- **Auto-dismiss** with customizable duration

## 🎨 UI/UX Design Principles

### Design System
- **Material Design 3** principles
- **Consistent spacing** using Material-UI theme
- **Color scheme** with primary/secondary colors
- **Typography hierarchy** with proper contrast

### Responsive Design
- **Mobile-first** approach
- **Breakpoints** for tablet and desktop
- **Flexible layouts** with CSS Grid and Flexbox
- **Touch-friendly** interface elements

### Accessibility
- **Semantic HTML** elements
- **ARIA labels** for screen readers
- **Keyboard navigation** support
- **Color contrast** compliance

## 🔧 API Integration

### Service Architecture
```
Frontend (Port 3000)
    ↓
├── Auth Service (Port 9001)
├── Project Service (Port 9002)
└── Notification Service (Port 9003)
```

### API Communication
- **Axios** for HTTP requests
- **Interceptors** for authentication headers
- **Error handling** with retry logic
- **Mock data fallbacks** when services are unavailable

### Example API Usage
```typescript
// In AuthContext
const login = async (username: string, password: string) => {
  try {
    const response = await axios.post('http://localhost:9001/api/auth/login', {
      username,
      password
    });
    // Handle success
  } catch (error) {
    // Handle error with fallback
  }
};
```

## 🧪 Testing Strategy

### Unit Tests
- **Components** testing with React Testing Library
- **Hooks** testing with custom test utilities
- **Utilities** function testing with Jest

### Integration Tests
- **API interactions** with mock responses
- **User workflows** end-to-end testing
- **Context providers** integration testing

### Test Files Location
```
src/
├── components/
│   ├── ErrorBoundary/
│   │   ├── ErrorBoundary.tsx
│   │   └── ErrorBoundary.test.tsx
│   └── Loading/
│       ├── Loading.tsx
│       └── Loading.test.tsx
```

### Running Tests
```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Run specific test file
npm test ErrorBoundary.test.tsx

# Run tests in CI mode
npm test -- --watchAll=false
```

## 🚀 Deployment

### Development Deployment
```bash
npm run build
# Serve build directory with your preferred static server
```

### Production Deployment
The project includes GitHub Actions workflow for:
- **Continuous Integration** - Testing, linting, type checking
- **Security Scanning** - Dependency audits
- **Automated Deployment** - To staging and production environments

### Environment Variables
Create `.env` files for different environments:

```bash
# .env.development
REACT_APP_AUTH_SERVICE_URL=http://localhost:9001
REACT_APP_PROJECT_SERVICE_URL=http://localhost:9002
REACT_APP_NOTIFICATION_SERVICE_URL=http://localhost:9003

# .env.production
REACT_APP_AUTH_SERVICE_URL=https://api.yourapp.com/auth
REACT_APP_PROJECT_SERVICE_URL=https://api.yourapp.com/projects
REACT_APP_NOTIFICATION_SERVICE_URL=https://api.yourapp.com/notifications
```

## 📊 Performance Optimization

### Code Splitting
- **Lazy loading** for route components
- **Dynamic imports** for large dependencies
- **Bundle analysis** with webpack-bundle-analyzer

### Caching Strategy
- **Service Worker** for offline functionality
- **Local Storage** for authentication tokens
- **Memory caching** for frequently accessed data

### Monitoring
- **Web Vitals** tracking for performance metrics
- **Error reporting** with error boundaries
- **Analytics** integration ready

## 🔒 Security Considerations

### Authentication
- **JWT tokens** stored securely
- **Automatic token refresh** handling
- **Route protection** with ProtectedRoute component

### Data Security
- **Input validation** with Zod schemas
- **XSS protection** with proper data sanitization
- **CSRF protection** considerations

### Dependencies
- **Regular security audits** with npm audit
- **Dependency updates** managed through Dependabot
- **Vulnerability scanning** in CI pipeline

## 🤝 Contributing

### Development Workflow
1. Create a feature branch from `develop`
2. Make your changes with tests
3. Run linting and type checking
4. Create a pull request to `develop`
5. After review, merge to `develop`
6. Production releases merge `develop` → `main`

### Code Standards
- **ESLint** for code quality
- **Prettier** for code formatting
- **TypeScript** strict mode enabled
- **Conventional commits** for commit messages

### Pull Request Template
- [ ] All tests pass
- [ ] Code is properly typed
- [ ] Components have tests
- [ ] Documentation updated
- [ ] No console errors/warnings

## 📞 Support & Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Kill process on port 3000
npx kill-port 3000
# Or set a different port
PORT=3001 npm start
```

**TypeScript Errors**
```bash
# Clear TypeScript cache
rm -rf node_modules/.cache
npm start
```

**Build Errors**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Getting Help
1. Check the [Issues](https://github.com/your-org/workflow-mgmt/issues) page
2. Review the documentation
3. Contact the development team

## 📈 Roadmap

### Planned Features
- [ ] **Real-time updates** with WebSocket integration
- [ ] **Advanced filtering** for projects and tasks
- [ ] **Drag-and-drop** task management (Kanban board)
- [ ] **File uploads** for project attachments
- [ ] **Advanced reporting** and analytics
- [ ] **Mobile app** with React Native
- [ ] **Offline-first** with service workers
- [ ] **Progressive Web App** capabilities

### Technical Improvements
- [ ] **Micro-frontend** architecture
- [ ] **Server-side rendering** with Next.js
- [ ] **Advanced state management** with Redux Toolkit
- [ ] **Component library** extraction
- [ ] **End-to-end testing** with Playwright
- [ ] **Performance monitoring** with Sentry
- [ ] **A/B testing** framework integration

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React team for React 19
- Material-UI team for the design system
- TypeScript team for type safety
- Testing Library team for testing utilities
- All contributors to open-source dependencies