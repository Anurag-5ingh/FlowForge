import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Alert,
  CircularProgress,
  Tabs,
  Tab,
} from '@mui/material';
import { Send as SendIcon } from '@mui/icons-material';
import axios from 'axios';

interface ServiceEndpoint {
  service: string;
  port: number;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  endpoint: string;
  description: string;
  samplePayload?: any;
}

interface ServiceHealth {
  service: string;
  port: number;
  status: 'up' | 'down' | 'checking';
  lastChecked?: Date;
  responseTime?: number;
}

const ApiTesterPage: React.FC = () => {
  const [selectedService, setSelectedService] = useState('');
  const [selectedEndpoint, setSelectedEndpoint] = useState('');
  const [requestBody, setRequestBody] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [healthStatus, setHealthStatus] = useState<ServiceHealth[]>([]);

  // Define all available services and endpoints
  const services: ServiceEndpoint[] = useMemo(() => [
    // Auth Service
    {
      service: 'auth-service',
      port: 9001,
      method: 'POST',
      endpoint: '/api/auth/login',
      description: 'User login',
      samplePayload: { username: 'admin', password: 'admin123' }
    },
    {
      service: 'auth-service',
      port: 9001,
      method: 'POST',
      endpoint: '/api/auth/register',
      description: 'User registration',
      samplePayload: { username: 'newuser', email: 'user@example.com', password: 'password123' }
    },
    {
      service: 'auth-service',
      port: 9001,
      method: 'GET',
      endpoint: '/api/auth/users',
      description: 'Get all users',
    },
    {
      service: 'auth-service',
      port: 9001,
      method: 'GET',
      endpoint: '/',
      description: 'Health check',
    },
    {
      service: 'auth-service',
      port: 9001,
      method: 'GET',
      endpoint: '/health',
      description: 'Service health status',
    },
    // Project Service (assuming similar endpoints)
    {
      service: 'project-service',
      port: 9002,
      method: 'GET',
      endpoint: '/',
      description: 'Health check',
    },
    {
      service: 'project-service',
      port: 9002,
      method: 'GET',
      endpoint: '/health',
      description: 'Service health status',
    },
    // Notification Service
    {
      service: 'notification-service',
      port: 9003,
      method: 'GET',
      endpoint: '/',
      description: 'Health check',
    },
    {
      service: 'notification-service',
      port: 9003,
      method: 'GET',
      endpoint: '/health',
      description: 'Service health status',
    },
  ], []);

  const uniqueServices = useMemo(() => Array.from(new Set(services.map(s => s.service))), [services]);

  const filteredEndpoints = services.filter(s => s.service === selectedService);

  const checkAllServicesHealth = useCallback(async () => {
    const healthPromises = uniqueServices.map(async (service) => {
      const serviceInfo = services.find(s => s.service === service);
      if (!serviceInfo) return null;
      
      const startTime = Date.now();
      try {
        await axios.get(`http://localhost:${serviceInfo.port}/`, { timeout: 5000 });
        const responseTime = Date.now() - startTime;
        return {
          service,
          port: serviceInfo.port,
          status: 'up' as const,
          lastChecked: new Date(),
          responseTime,
        };
      } catch (error) {
        return {
          service,
          port: serviceInfo.port,
          status: 'down' as const,
          lastChecked: new Date(),
        };
      }
    });

    const results = (await Promise.all(healthPromises)).filter(Boolean) as ServiceHealth[];
    setHealthStatus(results);
  }, [uniqueServices, services]);

  useEffect(() => {
    // Initialize health status
    const initialHealthStatus: ServiceHealth[] = uniqueServices.map(service => {
      const serviceInfo = services.find(s => s.service === service);
      return {
        service,
        port: serviceInfo?.port || 0,
        status: 'checking' as const,
      };
    });
    setHealthStatus(initialHealthStatus);
    
    // Check health for all services
    checkAllServicesHealth();
    
    // Set up interval for health checks
    const interval = setInterval(checkAllServicesHealth, 30000); // Check every 30 seconds
    
    return () => clearInterval(interval);
  }, [checkAllServicesHealth, services, uniqueServices]);

  const handleServiceChange = (service: string) => {
    setSelectedService(service);
    setSelectedEndpoint('');
    setRequestBody('');
    setResponse('');
  };

  const handleEndpointChange = (endpointPath: string) => {
    setSelectedEndpoint(endpointPath);
    const endpoint = services.find(s => s.service === selectedService && s.endpoint === endpointPath);
    if (endpoint?.samplePayload) {
      setRequestBody(JSON.stringify(endpoint.samplePayload, null, 2));
    } else {
      setRequestBody('');
    }
  };

  const sendRequest = async () => {
    if (!selectedService || !selectedEndpoint) return;

    const endpoint = services.find(s => s.service === selectedService && s.endpoint === selectedEndpoint);
    if (!endpoint) return;

    setIsLoading(true);
    const url = `http://localhost:${endpoint.port}${selectedEndpoint}`;
    
    try {
      let requestData = null;
      if (requestBody.trim()) {
        try {
          requestData = JSON.parse(requestBody);
        } catch (e) {
          throw new Error('Invalid JSON in request body');
        }
      }

      const startTime = Date.now();
      let result;

      switch (endpoint.method) {
        case 'GET':
          result = await axios.get(url);
          break;
        case 'POST':
          result = await axios.post(url, requestData);
          break;
        case 'PUT':
          result = await axios.put(url, requestData);
          break;
        case 'DELETE':
          result = await axios.delete(url);
          break;
        default:
          throw new Error('Unsupported method');
      }

      const responseTime = Date.now() - startTime;
      
      setResponse(JSON.stringify({
        status: result.status,
        statusText: result.statusText,
        headers: result.headers,
        data: result.data,
        responseTime: `${responseTime}ms`
      }, null, 2));
    } catch (error: any) {
      const errorInfo = {
        error: true,
        message: error.message,
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data
      };
      setResponse(JSON.stringify(errorInfo, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'up': return 'success';
      case 'down': return 'error';
      case 'checking': return 'warning';
      default: return 'default';
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        API Tester & Service Monitor
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Test all your microservices and monitor their health status in real-time.
      </Typography>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(_, newValue) => setTabValue(newValue)}>
          <Tab label="API Tester" />
          <Tab label="Service Health" />
        </Tabs>
      </Box>

      {tabValue === 0 && (
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
          {/* Request Configuration */}
          <Box sx={{ flex: 1 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Request Configuration
                </Typography>
                
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Service</InputLabel>
                  <Select
                    value={selectedService}
                    onChange={(e) => handleServiceChange(e.target.value)}
                  >
                    {uniqueServices.map((service) => (
                      <MenuItem key={service} value={service}>
                        {service}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {selectedService && (
                  <FormControl fullWidth sx={{ mb: 2 }}>
                    <InputLabel>Endpoint</InputLabel>
                    <Select
                      value={selectedEndpoint}
                      onChange={(e) => handleEndpointChange(e.target.value)}
                    >
                      {filteredEndpoints.map((endpoint) => (
                        <MenuItem key={endpoint.endpoint} value={endpoint.endpoint}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Chip 
                              label={endpoint.method} 
                              size="small" 
                              color={endpoint.method === 'GET' ? 'primary' : 'secondary'}
                            />
                            {endpoint.endpoint} - {endpoint.description}
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}

                {selectedEndpoint && (
                  <>
                    <TextField
                      fullWidth
                      label="Request Body (JSON)"
                      multiline
                      rows={8}
                      value={requestBody}
                      onChange={(e) => setRequestBody(e.target.value)}
                      sx={{ mb: 2 }}
                      placeholder="Enter JSON payload here..."
                    />

                    <Button
                      variant="contained"
                      fullWidth
                      onClick={sendRequest}
                      disabled={isLoading}
                      startIcon={isLoading ? <CircularProgress size={20} /> : <SendIcon />}
                    >
                      {isLoading ? 'Sending...' : 'Send Request'}
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </Box>

          {/* Response */}
          <Box sx={{ flex: 1 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Response
                </Typography>
                
                {response ? (
                  <TextField
                    fullWidth
                    multiline
                    rows={16}
                    value={response}
                    InputProps={{
                      readOnly: true,
                      sx: { fontFamily: 'monospace', fontSize: '0.875rem' }
                    }}
                  />
                ) : (
                  <Alert severity="info">
                    Select a service and endpoint, then click "Send Request" to see the response here.
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Box>
        </Box>
      )}

      {tabValue === 1 && (
        <Box>
          <Typography variant="h6" gutterBottom>
            Service Health Status
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            {healthStatus.map((service) => (
              <Box key={service.service} sx={{ minWidth: { xs: '100%', sm: '45%', md: '30%' } }}>
                  <Card>
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="h6">
                          {service.service}
                        </Typography>
                        <Chip 
                          label={service.status.toUpperCase()} 
                          color={getStatusColor(service.status) as any}
                          size="small"
                        />
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        Port: {service.port}
                      </Typography>
                      {service.responseTime && (
                        <Typography variant="body2" color="text.secondary">
                          Response Time: {service.responseTime}ms
                        </Typography>
                      )}
                      {service.lastChecked && (
                        <Typography variant="body2" color="text.secondary">
                          Last Checked: {service.lastChecked.toLocaleTimeString()}
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default ApiTesterPage;