import React, { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import type { SelectChangeEvent } from '@mui/material/Select';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchTask, deleteTask, patchTask, clearCurrentTask } from '../store/slices/tasksSlice';
import { fetchProjects } from '../store/slices/projectsSlice';
import { statusLabels, priorityLabels, priorityColors, statusColors } from '../utils/taskHelpers';
import { formatDateTime } from '../utils/formatDate';
import AppButton from '../ui/AppButton';
import AppSelect from '../ui/AppSelect';
import type { TaskStatus } from '../types';

const TaskDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const task = useAppSelector((s) => s.tasks.currentTask);
  const projects = useAppSelector((s) => s.projects.items);
  const isLoading = useAppSelector((s) => s.settings.isLoading);

  const [quickStatus, setQuickStatus] = useState<TaskStatus>('todo');

  useEffect(() => {
    if (id) {
      dispatch(fetchTask(Number(id)));
      dispatch(fetchProjects());
    }
    return () => { dispatch(clearCurrentTask()); };
  }, [id]);

  useEffect(() => {
    if (task) setQuickStatus(task.status);
  }, [task]);

  const handleStatusChange = async (status: TaskStatus) => {
    if (!task) return;
    setQuickStatus(status);
    await dispatch(patchTask({ id: task.id, payload: { status } }));
  };

  const handleDelete = async () => {
    if (!task || !window.confirm('Удалить задачу?')) return;
    await dispatch(deleteTask(task.id));
    navigate('/tasks');
  };

  if (!task) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Typography>Загрузка...</Typography>
      </Container>
    );
  }

  const project = projects.find((p) => p.id === task.project_id);

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <AppButton startIcon={<ArrowBackIcon />} onClick={() => navigate('/tasks')} sx={{ mb: 2 }}>
        Назад к задачам
      </AppButton>

      <Paper elevation={3} sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', flex: 1, mr: 2 }}>
            {task.title}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <AppButton
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={() => navigate('/tasks')}
            >
              Изменить
            </AppButton>
            <AppButton
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={handleDelete}
              loading={isLoading}
            >
              Удалить
            </AppButton>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
          <Chip label={statusLabels[task.status]} color={statusColors[task.status]} />
          <Chip label={priorityLabels[task.priority]} color={priorityColors[task.priority]} />
          {project && (
            <Chip label={project.name} sx={{ bgcolor: project.color, color: 'white' }} />
          )}
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Typography variant="h6" gutterBottom>Описание</Typography>
        <Typography color="text.secondary" sx={{ mb: 3, whiteSpace: 'pre-wrap' }}>
          {task.description || 'Нет описания'}
        </Typography>

        <Box sx={{ maxWidth: 250, mb: 3 }}>
          <AppSelect
            label="Быстро изменить статус"
            value={quickStatus}
            onChange={(e: SelectChangeEvent<string | number>) =>
              handleStatusChange(e.target.value as TaskStatus)
            }
          >
            <MenuItem value="todo">К выполнению</MenuItem>
            <MenuItem value="in_progress">В процессе</MenuItem>
            <MenuItem value="done">Выполнено</MenuItem>
          </AppSelect>
        </Box>

        <Divider sx={{ mb: 2 }} />
        <Box sx={{ display: 'flex', gap: 4 }}>
          <Box>
            <Typography variant="caption" color="text.secondary">Создано</Typography>
            <Typography variant="body2">{formatDateTime(task.created_at)}</Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">Обновлено</Typography>
            <Typography variant="body2">{formatDateTime(task.updated_at)}</Typography>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default TaskDetailPage;
