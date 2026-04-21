import React, { useState, useEffect } from 'react';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AppInput from '../ui/AppInput';
import AppButton from '../ui/AppButton';
import { useAppDispatch, useAppSelector } from '../store';
import { updateMe } from '../store/slices/userSlice';
import { formatDate } from '../utils/formatDate';

const ProfilePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { currentUser } = useAppSelector((s) => s.user);
  const isLoading = useAppSelector((s) => s.settings.isLoading);

  const [form, setForm] = useState({ full_name: '', email: '' });
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setForm({ full_name: currentUser.full_name, email: currentUser.email });
    }
  }, [currentUser]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(updateMe(form));
    if (updateMe.fulfilled.match(result)) setEditMode(false);
  };

  if (!currentUser) return null;

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
          <Avatar sx={{ width: 80, height: 80, mb: 2, bgcolor: 'primary.main' }}>
            <AccountCircleIcon sx={{ fontSize: 60 }} />
          </Avatar>
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>{currentUser.full_name}</Typography>
          <Typography color="text.secondary">@{currentUser.username}</Typography>
          <Typography variant="caption" color="text.secondary">
            Зарегистрирован: {formatDate(currentUser.created_at)}
          </Typography>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {editMode ? (
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <AppInput
              label="Полное имя"
              name="full_name"
              value={form.full_name}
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
            <Box sx={{ display: 'flex', gap: 2 }}>
              <AppButton type="submit" variant="contained" fullWidth loading={isLoading}>
                Сохранить
              </AppButton>
              <AppButton variant="outlined" fullWidth onClick={() => setEditMode(false)}>
                Отмена
              </AppButton>
            </Box>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box>
              <Typography variant="caption" color="text.secondary">Email</Typography>
              <Typography>{currentUser.email}</Typography>
            </Box>
            <AppButton variant="contained" onClick={() => setEditMode(true)}>
              Редактировать профиль
            </AppButton>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default ProfilePage;
