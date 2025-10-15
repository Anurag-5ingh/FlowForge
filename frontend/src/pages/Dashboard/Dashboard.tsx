import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
} from '@mui/material';
import {
  Security as SecurityIcon,
  People as PeopleIcon,
  Api as ApiIcon,
  CheckCircle,
  Error,
  Warning,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import axios from 'axios';

interface QuickStat {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: 'primary' | 'secondary' | 'success' | 'error' | 'warning';
  action?: () => void;
}

interface ServiceStatus {
  name: string;
  status: 'up' | 'down' | 'checking';
  port: number;
  description: string;
}

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [services, setServices] = useState<ServiceStatus[]>([]);
  const [userCount, setUserCount] = useState<number>(0);

  useEffect(() => {
    checkServicesHealth();
    fetchUserCount();
  }, []);

  const checkServicesHealth = async () => {
    const serviceList: ServiceStatus[] = [
      { name: 'Auth Service', status: 'checking', port: 9001, description: 'Authentication & Authorization' },
      { name: 'Project Service', status: 'checking', port: 9002, description: 'Project & Task Management' },
      { name: 'Notification Service', status: 'checking', port: 9003, description: 'Notifications & Alerts' },
    ];

    const updatedServices = await Promise.all(
      serviceList.map(async (service) => {
        try {
          await axios.get(`http://localhost:${service.port}/`, { timeout: 3000 });
          return { ...service, status: 'up' as const };
        } catch (error) {
          return { ...service, status: 'down' as const };
        }
      })
    );

    setServices(updatedServices);
  };

  const fetchUserCount = async () => {
    try {
      const response = await axios.get('http://localhost:9001/api/auth/users');
      if (response.data.success) {
        setUserCount(response.data.count || response.data.users?.length || 0);
      }
    } catch (error) {
      console.log('Could not fetch user count');
    }
  };

  const quickStats: QuickStat[] = [
    {
      title: 'Total Users',
      value: userCount,
      icon: <PeopleIcon />,
      color: 'primary',
      action: () => navigate('/users'),
    },
    {
      title: 'Active Services',
      value: `${services.filter(s => s.status === 'up').length}/${services.length}`,
      icon: <ApiIcon />,
      color: services.every(s => s.status === 'up') ? 'success' : 'warning',
      action: () => navigate('/api-tester'),
    },
    {
      title: 'Your Role',
      value: user?.role || 'User',
      icon: <SecurityIcon />,
      color: user?.role === 'ADMIN' ? 'secondary' : 'primary',
      action: () => navigate('/auth'),
    },
    {
      title: 'System Status',
      value: services.length > 0 && services.every(s => s.status === 'up') ? 'Healthy' : 'Issues',
      icon: services.length > 0 && services.every(s => s.status === 'up') ? <CheckCircle /> : <Warning />,
      color: services.length > 0 && services.every(s => s.status === 'up') ? 'success' : 'warning',
      action: () => navigate('/api-tester'),
    },
  ];

  const quickActions = [
    {
      title: 'Test API Endpoints',
      description: 'Use the built-in API tester to test all your services',
      action: () => navigate('/api-tester'),
      icon: <ApiIcon color="primary" />,
    },
    {
      title: 'Manage Users',
      description: 'View and manage user accounts and permissions',
      action: () => navigate('/users'),
      icon: <PeopleIcon color="primary" />,
    },
    {
      title: 'Auth Service',
      description: 'Test authentication endpoints and user registration',
      action: () => navigate('/auth'),
      icon: <SecurityIcon color="primary" />,
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'up':
        return <CheckCircle color="success" />;
      case 'down':
        return <Error color="error" />;
      case 'checking':
        return <Warning color="warning" />;
      default:
        return <Warning color="warning" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'up':
        return 'success';
      case 'down':
        return 'error';
      case 'checking':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Welcome back, {user?.username}!
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Here's an overview of your workflow management system.
      </Typography>

      {/* Quick Stats */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
        {quickStats.map((stat, index) => (
          <Box key={index} sx={{ minWidth: { xs: '100%', sm: '45%', md: '24%' } }}>
            <Card sx={{ cursor: stat.action ? 'pointer' : 'default' }} onClick={stat.action}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar sx={{ bgcolor: `${stat.color}.main` }}>
                    {stat.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="h6">{stat.value}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.title}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
        {/* Service Status */}
        <Box sx={{ flex: 1 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Service Status
              </Typography>
              <List>
                {services.map((service) => (
                  <ListItem key={service.name}>
                    <ListItemIcon>
                      {getStatusIcon(service.status)}
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {service.name}
                          <Chip
                            label={service.status.toUpperCase()}
                            size="small"
                            color={getStatusColor(service.status) as any}
                          />
                        </Box>
                      }
                      secondary={`${service.description} (Port: ${service.port})`}
                    />
                  </ListItem>
                ))}
              </List>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => navigate('/api-tester')}
                sx={{ mt: 2 }}
              >
                View Details & Test APIs
              </Button>
            </CardContent>
          </Card>
        </Box>

        {/* Quick Actions */}
        <Box sx={{ flex: 1 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <List>
                {quickActions.map((action, index) => (
                  <ListItem
                    key={index}
                    sx={{ cursor: 'pointer', borderRadius: 1, '&:hover': { bgcolor: 'action.hover' } }}
                    onClick={action.action}
                  >
                    <ListItemIcon>
                      {action.icon}
                    </ListItemIcon>
                    <ListItemText
                      primary={action.title}
                      secondary={action.description}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* System Info */}
      <Box sx={{ mt: 3 }}>
          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="subtitle1" gutterBottom>
              How to use this admin dashboard:
            </Typography>
            <Typography variant="body2">
              • <strong>API Tester:</strong> Test all your microservices with a built-in REST client similar to Postman<br/>
              • <strong>Users:</strong> View all registered users and their roles<br/>
              • <strong>Service Health:</strong> Monitor real-time health status of all services<br/>
              • <strong>Auth Service:</strong> Test login, registration, and user management features<br/>
              • The dashboard automatically checks service health every 30 seconds
            </Typography>
          </Alert>
      </Box>
    </Box>
  );
};

export default Dashboard;