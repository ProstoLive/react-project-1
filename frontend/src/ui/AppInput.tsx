import React from 'react';
import TextField from '@mui/material/TextField';
import type { TextFieldProps } from '@mui/material/TextField';

type AppInputProps = TextFieldProps;

const AppInput: React.FC<AppInputProps> = (props) => (
  <TextField fullWidth variant="outlined" size="small" {...props} />
);

export default AppInput;
