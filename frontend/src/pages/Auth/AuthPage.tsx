import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Alert,
  List,
  ListItem,
  ListItemText,
  Chip,
} from '@mui/material';
import { Security as SecurityIcon } from '@mui/icons-material';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';

const AuthPage: React.FC = () => {
  const [loginForm, setLoginForm] = useState({ username: 'john', password: 'john123' });
  const [registerForm, setRegisterForm] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const testLogin = async () => {
    setLoading(true);
    try {
      const result = await axios.post('http://localhost:9001/api/auth/login', loginForm);
      setResponse(JSON.stringify(result.data, null, 2));
    } catch (error: any) {
      setResponse(JSON.stringify({
        error: error.message,
        status: error.response?.status,
        data: error.response?.data
      }, null, 2));
    } finally {
      setLoading(false);
    }
  };

  const testRegister = async () => {
    setLoading(true);
    try {
      const result = await axios.post('http://localhost:9001/api/auth/register', registerForm);
      setResponse(JSON.stringify(result.data, null, 2));
    } catch (error: any) {
      setResponse(JSON.stringify({
        error: error.message,
        status: error.response?.status,
        data: error.response?.data
      }, null, 2));
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const result = await axios.get('http://localhost:9001/api/auth/users');
      setResponse(JSON.stringify(result.data, null, 2));
    } catch (error: any) {
      setResponse(JSON.stringify({
        error: error.message,
        status: error.response?.status,
        data: error.response?.data
      }, null, 2));
    } finally {
      setLoading(false);
    }
  };

  const demoUsers = [
    { username: 'admin', password: 'admin123', role: 'ADMIN' },
    { username: 'john', password: 'john123', role: 'USER' },
    { username: 'jane', password: 'jane123', role: 'USER' },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <SecurityIcon sx={{ mr: 1 }} />
        <Typography variant="h4">
          Authentication Service Testing
        </Typography>
      </Box>
      
      <Alert severity="info" sx={{ mb: 3 }}>
        Test the authentication service endpoints. Current user: <strong>{user?.username}</strong> ({user?.role})
      </Alert>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
        {/* Demo Users */}
        <Box sx={{ minWidth: { xs: '100%', md: '33%' } }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Demo Users
              </Typography>
              <List dense>
                {demoUsers.map((demoUser) => (
                  <ListItem key={demoUser.username}>
                    <ListItemText
                      primary={demoUser.username}
                      secondary={
                        <Box>
                          <Typography variant="body2" component="span">
                            Password: {demoUser.password}
                          </Typography>
                          <br />
                          <Chip 
                            label={demoUser.role} 
                            size="small" 
                            color={demoUser.role === 'ADMIN' ? 'secondary' : 'primary'}
                            sx={{ mt: 0.5 }}
                          />
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
              <Button
                variant="outlined"
                fullWidth
                onClick={fetchUsers}
                disabled={loading}
                sx={{ mt: 2 }}
              >
                Fetch All Users
              </Button>
            </CardContent>
          </Card>
        </Box>

        {/* Test Forms */}
        <Box sx={{ minWidth: { xs: '100%', md: '33%' } }}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Test Login
              </Typography>
              <TextField
                fullWidth
                label="Username"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                sx={{ mb: 2 }}
              />
              <Button
                variant="contained"
                fullWidth
                onClick={testLogin}
                disabled={loading}
              >
                Test Login
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Test Registration
              </Typography>
              <TextField
                fullWidth
                label="Username"
                value={registerForm.username}
                onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={registerForm.email}
                onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={registerForm.password}
                onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                sx={{ mb: 2 }}
              />
              <Button
                variant="contained"
                fullWidth
                onClick={testRegister}
                disabled={loading}
              >
                Test Registration
              </Button>
            </CardContent>
          </Card>
        </Box>

        {/* Response */}
        <Box sx={{ minWidth: { xs: '100%', md: '33%' } }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                API Response
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={20}
                value={response}
                InputProps={{
                  readOnly: true,
                  sx: { fontFamily: 'monospace', fontSize: '0.875rem' }
                }}
                placeholder="API responses will appear here..."
              />
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default AuthPage;