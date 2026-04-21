import React, { useState } from 'react';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import { useNavigate } from 'react-router-dom';
import AppInput from '../ui/AppInput';
import AppButton from '../ui/AppButton';
import { useAppDispatch, useAppSelector } from '../store';
import { loginUser } from '../store/slices/userSlice';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector((s) => s.settings.isLoading);

  const [form, setForm] = useState({ username: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(loginUser(form));
    if (loginUser.fulfilled.match(result)) {
      navigate('/dashboard');
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h5" textAlign="center" gutterBottom fontWeight="bold">
          Вход в аккаунт
        </Typography>
        <Box component="form" onSubmit={handleSubmit} display="flex" flexDirection="column" gap={2}>
          <AppInput
            label="Логин"
            name="username"
            value={form.username}
            onChange={handleChange}
            required
            autoComplete="username"
          />
          <AppInput
            label="Пароль"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
            autoComplete="current-password"
          />
          <AppButton type="submit" variant="contained" fullWidth loading={isLoading}>
            Войти
          </AppButton>
        </Box>
        <Box textAlign="center" mt={2}>
          <Typography variant="body2">
            Нет аккаунта?{' '}
            <Link component="button" onClick={() => navigate('/register')}>
              Зарегистрироваться
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default LoginPage;
