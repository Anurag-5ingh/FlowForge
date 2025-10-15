import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Alert,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from '@mui/material';
import {
  Assignment as ProjectIcon,
  Add as AddIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  PlayArrow,
  Pause,
  CheckCircle,
  Schedule,
} from '@mui/icons-material';
import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

interface Project {
  id: number;
  name: string;
  description: string;
  status: 'PLANNING' | 'IN_PROGRESS' | 'COMPLETED' | 'PAUSED';
  createdAt?: string;
  updatedAt?: string;
  tasksCount?: number;
  completedTasks?: number;
}

interface Task {
  id: number;
  title: string;
  status: 'TODO' | 'IN_PROGRESS' | 'COMPLETED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  assignedTo?: string;
  dueDate?: string;
}

const ProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    status: 'PLANNING'
  });
  // const navigate = useNavigate(); // TODO: implement project navigation

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('http://localhost:9002/api/projects');
      if (response.data.success || Array.isArray(response.data)) {
        const projectsData = response.data.projects || response.data;
        setProjects(projectsData);
      } else {
        setError('Failed to fetch projects');
      }
    } catch (error: any) {
      console.error('Error fetching projects:', error);
      setError('Failed to connect to project service. Make sure it\'s running on port 9002.');
      
      // Show mock data if service is not available
      setProjects([
        {
          id: 1,
          name: 'E-Commerce Website',
          description: 'Complete e-commerce platform with user authentication and payment integration',
          status: 'IN_PROGRESS',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-15',
          tasksCount: 8,
          completedTasks: 5
        },
        {
          id: 2,
          name: 'Mobile App Development',
          description: 'Cross-platform mobile app using React Native',
          status: 'PLANNING',
          createdAt: '2024-01-10',
          updatedAt: '2024-01-12',
          tasksCount: 12,
          completedTasks: 2
        },
        {
          id: 3,
          name: 'API Refactoring',
          description: 'Modernize legacy APIs and improve performance',
          status: 'COMPLETED',
          createdAt: '2023-12-01',
          updatedAt: '2024-01-05',
          tasksCount: 6,
          completedTasks: 6
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchProjectTasks = async (projectId: number) => {
    try {
      const response = await axios.get(`http://localhost:9002/api/projects/${projectId}/tasks`);
      if (response.data.success || Array.isArray(response.data)) {
        setTasks(response.data.tasks || response.data);
      }
    } catch (error) {
      // Mock tasks data
      setTasks([
        { id: 1, title: 'Setup Database Schema', status: 'COMPLETED', priority: 'HIGH', assignedTo: 'john', dueDate: '2024-01-20' },
        { id: 2, title: 'Implement Authentication', status: 'IN_PROGRESS', priority: 'HIGH', assignedTo: 'jane', dueDate: '2024-01-25' },
        { id: 3, title: 'Create Product Catalog', status: 'TODO', priority: 'MEDIUM', assignedTo: 'admin', dueDate: '2024-02-01' },
        { id: 4, title: 'Payment Integration', status: 'TODO', priority: 'HIGH', dueDate: '2024-02-10' },
      ]);
    }
  };

  const handleCreateProject = async () => {
    try {
      const response = await axios.post('http://localhost:9002/api/projects', newProject);
      if (response.data.success) {
        setOpenDialog(false);
        setNewProject({ name: '', description: '', status: 'PLANNING' });
        fetchProjects();
      }
    } catch (error: any) {
      console.error('Error creating project:', error);
      // For demo purposes, add to local state
      const mockProject: Project = {
        id: Date.now(),
        ...newProject,
        status: newProject.status as 'PLANNING' | 'IN_PROGRESS' | 'COMPLETED' | 'PAUSED',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        tasksCount: 0,
        completedTasks: 0,
      };
      setProjects(prev => [...prev, mockProject]);
      setOpenDialog(false);
      setNewProject({ name: '', description: '', status: 'PLANNING' });
    }
  };

  const handleViewProject = (project: Project) => {
    setSelectedProject(project);
    fetchProjectTasks(project.id);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PLANNING':
        return 'info';
      case 'IN_PROGRESS':
        return 'warning';
      case 'COMPLETED':
        return 'success';
      case 'PAUSED':
        return 'default';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PLANNING':
        return <Schedule />;
      case 'IN_PROGRESS':
        return <PlayArrow />;
      case 'COMPLETED':
        return <CheckCircle />;
      case 'PAUSED':
        return <Pause />;
      default:
        return <Schedule />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH':
        return 'error';
      case 'MEDIUM':
        return 'warning';
      case 'LOW':
        return 'success';
      default:
        return 'default';
    }
  };

  const calculateProgress = (project: Project) => {
    if (!project.tasksCount) return 0;
    return Math.round(((project.completedTasks || 0) / project.tasksCount) * 100);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <ProjectIcon sx={{ mr: 1 }} />
          <Typography variant="h4">
            Project Management
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenDialog(true)}
        >
          New Project
        </Button>
      </Box>

      {error && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          {error}
          {error.includes('project service') && (
            <>
              <br />
              <Typography variant="body2" sx={{ mt: 1 }}>
                <strong>Showing mock data for demonstration.</strong> Start the project service to see real data.
              </Typography>
            </>
          )}
        </Alert>
      )}

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        {projects.map((project) => (
          <Box key={project.id} sx={{ minWidth: { xs: '100%', md: '45%', lg: '30%' } }}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6" noWrap>
                    {project.name}
                  </Typography>
                  <Chip 
                    label={project.status} 
                    color={getStatusColor(project.status) as any}
                    size="small"
                    icon={getStatusIcon(project.status)}
                  />
                </Box>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, height: 40, overflow: 'hidden' }}>
                  {project.description}
                </Typography>

                {project.tasksCount !== undefined && (
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">
                        Progress ({project.completedTasks}/{project.tasksCount} tasks)
                      </Typography>
                      <Typography variant="body2" fontWeight="bold">
                        {calculateProgress(project)}%
                      </Typography>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={calculateProgress(project)} 
                      sx={{ height: 6, borderRadius: 3 }}
                    />
                  </Box>
                )}

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    {project.updatedAt && new Date(project.updatedAt).toLocaleDateString()}
                  </Typography>
                  <Box>
                    <IconButton 
                      size="small" 
                      onClick={() => handleViewProject(project)}
                      color="primary"
                    >
                      <ViewIcon />
                    </IconButton>
                    <IconButton size="small" color="primary">
                      <EditIcon />
                    </IconButton>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>

      {projects.length === 0 && !loading && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <ProjectIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No projects found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Create your first project to get started with project management.
          </Typography>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenDialog(true)}>
            Create Project
          </Button>
        </Box>
      )}

      {/* Create Project Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create New Project</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Project Name"
            value={newProject.name}
            onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
            sx={{ mb: 2, mt: 1 }}
          />
          <TextField
            fullWidth
            label="Description"
            multiline
            rows={3}
            value={newProject.description}
            onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
            sx={{ mb: 2 }}
          />
          <FormControl fullWidth>
            <InputLabel>Initial Status</InputLabel>
            <Select
              value={newProject.status}
              onChange={(e) => setNewProject({ ...newProject, status: e.target.value })}
            >
              <MenuItem value="PLANNING">Planning</MenuItem>
              <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
              <MenuItem value="PAUSED">Paused</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button 
            onClick={handleCreateProject} 
            variant="contained"
            disabled={!newProject.name || !newProject.description}
          >
            Create Project
          </Button>
        </DialogActions>
      </Dialog>

      {/* Project Details Dialog */}
      <Dialog 
        open={Boolean(selectedProject)} 
        onClose={() => setSelectedProject(null)} 
        maxWidth="md" 
        fullWidth
      >
        {selectedProject && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                {selectedProject.name}
                <Chip 
                  label={selectedProject.status} 
                  color={getStatusColor(selectedProject.status) as any}
                  size="small"
                />
              </Box>
            </DialogTitle>
            <DialogContent>
              <Typography variant="body1" sx={{ mb: 3 }}>
                {selectedProject.description}
              </Typography>
              
              <Typography variant="h6" gutterBottom>
                Project Tasks ({tasks.length})
              </Typography>
              
              <TableContainer component={Paper} elevation={0}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Task</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Priority</TableCell>
                      <TableCell>Assigned To</TableCell>
                      <TableCell>Due Date</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tasks.map((task) => (
                      <TableRow key={task.id}>
                        <TableCell>{task.title}</TableCell>
                        <TableCell>
                          <Chip 
                            label={task.status} 
                            size="small"
                            color={task.status === 'COMPLETED' ? 'success' : task.status === 'IN_PROGRESS' ? 'warning' : 'default'}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={task.priority} 
                            size="small"
                            color={getPriorityColor(task.priority) as any}
                          />
                        </TableCell>
                        <TableCell>{task.assignedTo || 'Unassigned'}</TableCell>
                        <TableCell>
                          {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              
              {tasks.length === 0 && (
                <Typography variant="body2" color="text.secondary" align="center" sx={{ py: 2 }}>
                  No tasks found for this project.
                </Typography>
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setSelectedProject(null)}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default ProjectsPage;