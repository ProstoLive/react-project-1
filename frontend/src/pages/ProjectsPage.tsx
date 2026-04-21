import React, { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import AddIcon from '@mui/icons-material/Add';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchProjects, createProject, updateProject, deleteProject } from '../store/slices/projectsSlice';
import { fetchTasks } from '../store/slices/tasksSlice';
import ProjectCard from '../components/ProjectCard/ProjectCard';
import AppButton from '../ui/AppButton';
import AppInput from '../ui/AppInput';
import type { Project, CreateProjectPayload } from '../types';

const COLORS = ['#1976d2', '#388e3c', '#d32f2f', '#f57c00', '#7b1fa2', '#0288d1', '#c2185b'];

const emptyForm: CreateProjectPayload = { name: '', description: '', color: COLORS[0] };

const ProjectsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const projects = useAppSelector((s) => s.projects.items);
  const tasks = useAppSelector((s) => s.tasks.items);
  const isLoading = useAppSelector((s) => s.settings.isLoading);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editProject, setEditProject] = useState<Project | null>(null);
  const [form, setForm] = useState<CreateProjectPayload>(emptyForm);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchTasks());
  }, []);

  const openCreate = () => {
    setEditProject(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEdit = (project: Project) => {
    setEditProject(project);
    setForm({ name: project.name, description: project.description, color: project.color });
    setDialogOpen(true);
  };

  const handleSubmit = async () => {
    if (editProject) {
      await dispatch(updateProject({ id: editProject.id, payload: form }));
    } else {
      await dispatch(createProject(form));
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Удалить проект?')) dispatch(deleteProject(id));
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>Проекты</Typography>
        <AppButton variant="contained" startIcon={<AddIcon />} onClick={openCreate}>
          Новый проект
        </AppButton>
      </Box>

      {projects.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography color="text.secondary">Проектов пока нет</Typography>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {projects.map((project) => (
            <Grid item xs={12} sm={6} md={4} key={project.id}>
              <ProjectCard
                project={project}
                taskCount={tasks.filter((t) => t.project_id === project.id).length}
                onDelete={handleDelete}
                onEdit={openEdit}
              />
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editProject ? 'Редактировать проект' : 'Новый проект'}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <AppInput
              label="Название"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              required
            />
            <AppInput
              label="Описание"
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              multiline
              rows={3}
            />
            <Box>
              <Typography variant="body2" gutterBottom>Цвет проекта</Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {COLORS.map((color) => (
                  <Box
                    key={color}
                    onClick={() => setForm((p) => ({ ...p, color }))}
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      bgcolor: color,
                      cursor: 'pointer',
                      border: form.color === color ? '3px solid #000' : '3px solid transparent',
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <AppButton onClick={() => setDialogOpen(false)}>Отмена</AppButton>
          <AppButton variant="contained" onClick={handleSubmit} loading={isLoading} disabled={!form.name}>
            {editProject ? 'Сохранить' : 'Создать'}
          </AppButton>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ProjectsPage;
