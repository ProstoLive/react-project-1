import React from 'react';
import Button from '@mui/material/Button';
import type { ButtonProps } from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

interface AppButtonProps extends ButtonProps {
  loading?: boolean;
}

const AppButton: React.FC<AppButtonProps> = ({ loading = false, children, disabled, ...rest }) => (
  <Button disabled={disabled || loading} {...rest}>
    {loading ? <CircularProgress size={20} color="inherit" /> : children}
  </Button>
);

export default AppButton;
