import React, { useEffect } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import AssignmentIcon from '@mui/icons-material/Assignment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import FolderIcon from '@mui/icons-material/Folder';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchTasks } from '../store/slices/tasksSlice';
import { fetchProjects } from '../store/slices/projectsSlice';
import { statusLabels, priorityColors, priorityLabels } from '../utils/taskHelpers';
import { formatDate } from '../utils/formatDate';
import AppButton from '../ui/AppButton';

const DashboardPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { currentUser } = useAppSelector((s) => s.user);
  const tasks = useAppSelector((s) => s.tasks.items);
  const projects = useAppSelector((s) => s.projects.items);

  useEffect(() => {
    dispatch(fetchTasks());
    dispatch(fetchProjects());
  }, []);

  const todoCount = tasks.filter((t) => t.status === 'todo').length;
  const inProgressCount = tasks.filter((t) => t.status === 'in_progress').length;
  const doneCount = tasks.filter((t) => t.status === 'done').length;
  const recentTasks = [...tasks].sort((a, b) => b.id - a.id).slice(0, 5);

  const stats = [
    { label: 'Всего задач', value: tasks.length, icon: <AssignmentIcon color="primary" />, color: '#e3f2fd' },
    { label: 'В процессе', value: inProgressCount, icon: <HourglassEmptyIcon color="warning" />, color: '#fff8e1' },
    { label: 'Выполнено', value: doneCount, icon: <CheckCircleIcon color="success" />, color: '#e8f5e9' },
    { label: 'Проектов', value: projects.length, icon: <FolderIcon color="secondary" />, color: '#f3e5f5' },
  ];

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ fontWeight: 'bold' }} gutterBottom>
        Добро пожаловать, {currentUser?.full_name || currentUser?.username}!
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((s) => (
          <Grid item xs={12} sm={6} md={3} key={s.label}>
            <Paper elevation={2} sx={{ p: 3, bgcolor: s.color }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>{s.value}</Typography>
                  <Typography color="text.secondary">{s.label}</Typography>
                </Box>
                {s.icon}
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Последние задачи</Typography>
              <AppButton variant="text" onClick={() => navigate('/tasks')}>
                Все задачи
              </AppButton>
            </Box>
            {recentTasks.length === 0 ? (
              <Typography color="text.secondary">Задач пока нет</Typography>
            ) : (
              recentTasks.map((task) => (
                <Box
                  key={task.id}
                  sx={{ p: 1.5, mb: 1, border: '1px solid', borderColor: 'divider', borderRadius: 1, cursor: 'pointer', '&:hover': { bgcolor: 'action.hover' } }}
                  onClick={() => navigate(`/tasks/${task.id}`)}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography sx={{ fontWeight: 500 }}>{task.title}</Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip label={statusLabels[task.status]} size="small" />
                      <Chip label={priorityLabels[task.priority]} color={priorityColors[task.priority]} size="small" />
                    </Box>
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    {formatDate(task.created_at)}
                  </Typography>
                </Box>
              ))
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Статистика</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography color="text.secondary">К выполнению</Typography>
                <Typography sx={{ fontWeight: 'bold' }}>{todoCount}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography color="text.secondary">В процессе</Typography>
                <Typography sx={{ fontWeight: 'bold' }}>{inProgressCount}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography color="text.secondary">Выполнено</Typography>
                <Typography sx={{ fontWeight: 'bold' }}>{doneCount}</Typography>
              </Box>
            </Box>
            <AppButton variant="contained" fullWidth sx={{ mt: 3 }} onClick={() => navigate('/tasks')}>
              Перейти к задачам
            </AppButton>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default DashboardPage;
