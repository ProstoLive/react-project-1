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
import { registerUser } from '../store/slices/userSlice';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector((s) => s.settings.isLoading);

  const [form, setForm] = useState({
    username: '',
    email: '',
    full_name: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(registerUser(form));
    if (registerUser.fulfilled.match(result)) {
      navigate('/dashboard');
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h5" textAlign="center" gutterBottom fontWeight="bold">
          Регистрация
        </Typography>
        <Box component="form" onSubmit={handleSubmit} display="flex" flexDirection="column" gap={2}>
          <AppInput
            label="Логин"
            name="username"
            value={form.username}
            onChange={handleChange}
            required
          />
          <AppInput
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <AppInput
            label="Полное имя"
            name="full_name"
            value={form.full_name}
            onChange={handleChange}
            required
          />
          <AppInput
            label="Пароль"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <AppButton type="submit" variant="contained" fullWidth loading={isLoading}>
            Зарегистрироваться
          </AppButton>
        </Box>
        <Box textAlign="center" mt={2}>
          <Typography variant="body2">
            Уже есть аккаунт?{' '}
            <Link component="button" onClick={() => navigate('/login')}>
              Войти
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default RegisterPage;
