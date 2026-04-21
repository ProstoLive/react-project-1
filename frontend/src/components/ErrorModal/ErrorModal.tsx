import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import Box from '@mui/material/Box';
import AppButton from '../../ui/AppButton';
import { useAppDispatch, useAppSelector } from '../../store';
import { closeErrorModal } from '../../store/slices/settingsSlice';

const ErrorModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isErrorModalOpen, errorMessage } = useAppSelector((s) => s.settings);

  return (
    <Dialog open={isErrorModalOpen} onClose={() => dispatch(closeErrorModal())} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ErrorOutlineIcon color="error" />
          Произошла ошибка
        </Box>
      </DialogTitle>
      <DialogContent>
        <DialogContentText>{errorMessage}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <AppButton onClick={() => dispatch(closeErrorModal())} variant="contained" color="error">
          Закрыть
        </AppButton>
      </DialogActions>
    </Dialog>
  );
};

export default ErrorModal;
