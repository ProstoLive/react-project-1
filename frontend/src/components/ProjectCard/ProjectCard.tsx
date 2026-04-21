import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import type { Project } from '../../types';
import { formatDate } from '../../utils/formatDate';

interface ProjectCardProps {
  project: Project;
  taskCount: number;
  onDelete: (id: number) => void;
  onEdit: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, taskCount, onDelete, onEdit }) => (
  <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <CardContent sx={{ flexGrow: 1 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <Box sx={{ width: 16, height: 16, borderRadius: '50%', bgcolor: project.color, flexShrink: 0 }} />
        <Typography variant="h6" noWrap>{project.name}</Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1, minHeight: 40 }}>
        {project.description || 'Нет описания'}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
        Задач: {taskCount}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
        Создано: {formatDate(project.created_at)}
      </Typography>
    </CardContent>
    <CardActions>
      <Tooltip title="Редактировать">
        <IconButton size="small" onClick={() => onEdit(project)}>
          <EditIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Удалить">
        <IconButton size="small" color="error" onClick={() => onDelete(project.id)}>
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </CardActions>
  </Card>
);

export default ProjectCard;
