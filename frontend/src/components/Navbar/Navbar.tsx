import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AssignmentIcon from '@mui/icons-material/Assignment';
import FolderIcon from '@mui/icons-material/Folder';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store';
import { logout } from '../../store/slices/userSlice';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector((s) => s.user.isAuthenticated);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          sx={{ cursor: 'pointer', flexGrow: 1 }}
          onClick={() => navigate(isAuthenticated ? '/dashboard' : '/')}
        >
          TaskTracker
        </Typography>
        {isAuthenticated && (
          <Box sx={{ display: 'flex' }}>
            <Tooltip title="Дашборд">
              <IconButton color="inherit" onClick={() => navigate('/dashboard')}>
                <DashboardIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Задачи">
              <IconButton color="inherit" onClick={() => navigate('/tasks')}>
                <AssignmentIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Проекты">
              <IconButton color="inherit" onClick={() => navigate('/projects')}>
                <FolderIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Профиль">
              <IconButton color="inherit" onClick={() => navigate('/profile')}>
                <AccountCircleIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Выйти">
              <IconButton color="inherit" onClick={handleLogout}>
                <LogoutIcon />
              </IconButton>
            </Tooltip>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
