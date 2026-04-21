import React, { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import AddIcon from '@mui/icons-material/Add';
import type { SelectChangeEvent } from '@mui/material/Select';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchTasks, createTask, updateTask, deleteTask } from '../store/slices/tasksSlice';
import { fetchProjects } from '../store/slices/projectsSlice';
import {
  setStatusFilter,
  setPriorityFilter,
  setProjectFilter,
  setSearch,
  resetFilters,
} from '../store/slices/filtersSlice';
import TaskCard from '../components/TaskCard/TaskCard';
import AppButton from '../ui/AppButton';
import AppInput from '../ui/AppInput';
import AppSelect from '../ui/AppSelect';
import type { Task, CreateTaskPayload, TaskStatus, TaskPriority } from '../types';

const STATUSES: Array<{ value: TaskStatus | 'all'; label: string }> = [
  { value: 'all', label: 'Все статусы' },
  { value: 'todo', label: 'К выполнению' },
  { value: 'in_progress', label: 'В процессе' },
  { value: 'done', label: 'Выполнено' },
];

const PRIORITIES: Array<{ value: TaskPriority | 'all'; label: string }> = [
  { value: 'all', label: 'Все приоритеты' },
  { value: 'low', label: 'Низкий' },
  { value: 'medium', label: 'Средний' },
  { value: 'high', label: 'Высокий' },
];

const emptyForm: CreateTaskPayload = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  project_id: null,
};

const TasksPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector((s) => s.tasks.items);
  const projects = useAppSelector((s) => s.projects.items);
  const filters = useAppSelector((s) => s.filters);
  const isLoading = useAppSelector((s) => s.settings.isLoading);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [form, setForm] = useState<CreateTaskPayload>(emptyForm);

  useEffect(() => {
    dispatch(fetchTasks());
    dispatch(fetchProjects());
  }, []);

  const filteredTasks = tasks.filter((t) => {
    if (filters.status !== 'all' && t.status !== filters.status) return false;
    if (filters.priority !== 'all' && t.priority !== filters.priority) return false;
    if (filters.project_id !== null && t.project_id !== filters.project_id) return false;
    if (filters.search && !t.title.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  const openCreate = () => {
    setEditTask(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEdit = (task: Task) => {
    setEditTask(task);
    setForm({ title: task.title, description: task.description, status: task.status, priority: task.priority, project_id: task.project_id });
    setDialogOpen(true);
  };

  const handleSubmit = async () => {
    if (editTask) {
      await dispatch(updateTask({ id: editTask.id, payload: form }));
    } else {
      await dispatch(createTask(form));
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Удалить задачу?')) dispatch(deleteTask(id));
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>Задачи</Typography>
        <AppButton variant="contained" startIcon={<AddIcon />} onClick={openCreate}>
          Новая задача
        </AppButton>
      </Box>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <AppInput
            label="Поиск по названию"
            value={filters.search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <AppSelect
            label="Статус"
            value={filters.status}
            onChange={(e: SelectChangeEvent<string | number>) =>
              dispatch(setStatusFilter(e.target.value as TaskStatus | 'all'))
            }
          >
            {STATUSES.map((s) => <MenuItem key={s.value} value={s.value}>{s.label}</MenuItem>)}
          </AppSelect>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <AppSelect
            label="Приоритет"
            value={filters.priority}
            onChange={(e: SelectChangeEvent<string | number>) =>
              dispatch(setPriorityFilter(e.target.value as TaskPriority | 'all'))
            }
          >
            {PRIORITIES.map((p) => <MenuItem key={p.value} value={p.value}>{p.label}</MenuItem>)}
          </AppSelect>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <AppSelect
            label="Проект"
            value={filters.project_id ?? ''}
            onChange={(e: SelectChangeEvent<string | number>) =>
              dispatch(setProjectFilter(e.target.value === '' ? null : Number(e.target.value)))
            }
          >
            <MenuItem value="">Все проекты</MenuItem>
            {projects.map((p) => <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>)}
          </AppSelect>
        </Grid>
        <Grid item xs={12} sm={6} md={1} sx={{ display: 'flex', alignItems: 'center' }}>
          <AppButton variant="outlined" fullWidth onClick={() => dispatch(resetFilters())}>
            Сброс
          </AppButton>
        </Grid>
      </Grid>

      {filteredTasks.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography color="text.secondary">Задач не найдено</Typography>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {filteredTasks.map((task) => (
            <Grid item xs={12} sm={6} md={4} key={task.id}>
              <TaskCard task={task} onDelete={handleDelete} onEdit={openEdit} />
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editTask ? 'Редактировать задачу' : 'Новая задача'}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <AppInput
              label="Название"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              required
            />
            <AppInput
              label="Описание"
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              multiline
              rows={3}
            />
            <AppSelect
              label="Статус"
              value={form.status}
              onChange={(e: SelectChangeEvent<string | number>) =>
                setForm((p) => ({ ...p, status: e.target.value as TaskStatus }))
              }
            >
              {STATUSES.filter((s) => s.value !== 'all').map((s) => (
                <MenuItem key={s.value} value={s.value}>{s.label}</MenuItem>
              ))}
            </AppSelect>
            <AppSelect
              label="Приоритет"
              value={form.priority}
              onChange={(e: SelectChangeEvent<string | number>) =>
                setForm((p) => ({ ...p, priority: e.target.value as TaskPriority }))
              }
            >
              {PRIORITIES.filter((p) => p.value !== 'all').map((p) => (
                <MenuItem key={p.value} value={p.value}>{p.label}</MenuItem>
              ))}
            </AppSelect>
            <AppSelect
              label="Проект"
              value={form.project_id ?? ''}
              onChange={(e: SelectChangeEvent<string | number>) =>
                setForm((p) => ({ ...p, project_id: e.target.value === '' ? null : Number(e.target.value) }))
              }
            >
              <MenuItem value="">Без проекта</MenuItem>
              {projects.map((p) => <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>)}
            </AppSelect>
          </Box>
        </DialogContent>
        <DialogActions>
          <AppButton onClick={() => setDialogOpen(false)}>Отмена</AppButton>
          <AppButton variant="contained" onClick={handleSubmit} loading={isLoading} disabled={!form.title}>
            {editTask ? 'Сохранить' : 'Создать'}
          </AppButton>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default TasksPage;
