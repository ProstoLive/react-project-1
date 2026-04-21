import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import FolderIcon from '@mui/icons-material/Folder';
import FilterListIcon from '@mui/icons-material/FilterList';
import { useNavigate } from 'react-router-dom';
import AppButton from '../ui/AppButton';

const features = [
  { icon: <CheckCircleIcon color="primary" fontSize="large" />, title: 'Управление задачами', desc: 'Создавайте, редактируйте и отслеживайте задачи с приоритетами и статусами.' },
  { icon: <FolderIcon color="primary" fontSize="large" />, title: 'Проекты', desc: 'Группируйте задачи по проектам для удобной организации работы.' },
  { icon: <FilterListIcon color="primary" fontSize="large" />, title: 'Фильтрация', desc: 'Находите нужные задачи с помощью фильтров по статусу, приоритету и проекту.' },
];

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
          color: 'white',
          py: 10,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" sx={{ fontWeight: 'bold' }} gutterBottom>
            TaskTracker
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
            Простой и удобный трекер задач для вашей команды
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <AppButton
              variant="contained"
              color="inherit"
              size="large"
              sx={{ color: '#1976d2' }}
              onClick={() => navigate('/register')}
            >
              Начать бесплатно
            </AppButton>
            <AppButton
              variant="outlined"
              color="inherit"
              size="large"
              onClick={() => navigate('/login')}
            >
              Войти
            </AppButton>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h4" sx={{ textAlign: 'center', fontWeight: 'bold' }} gutterBottom>
          Возможности
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          {features.map((f) => (
            <Grid item xs={12} md={4} key={f.title}>
              <Paper elevation={2} sx={{ p: 4, textAlign: 'center', height: '100%' }}>
                <Box sx={{ mb: 2 }}>{f.icon}</Box>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }} gutterBottom>
                  {f.title}
                </Typography>
                <Typography color="text.secondary">{f.desc}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 6, textAlign: 'center' }}>
        <Container maxWidth="sm">
          <Typography variant="h5" gutterBottom>
            Готовы начать?
          </Typography>
          <AppButton
            variant="contained"
            color="inherit"
            size="large"
            sx={{ color: '#1976d2', mt: 2 }}
            onClick={() => navigate('/register')}
          >
            Зарегистрироваться
          </AppButton>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;
