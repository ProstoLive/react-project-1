import React from 'react';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import type { SelectChangeEvent } from '@mui/material/Select';

interface AppSelectProps {
  label: string;
  value: string | number | '';
  onChange: (e: SelectChangeEvent<string | number>) => void;
  children: React.ReactNode;
}

const AppSelect: React.FC<AppSelectProps> = ({
  label,
  children,
  value,
  onChange,
}) => {
  const labelId = `${label.replace(/\s+/g, '-').toLowerCase()}-label`;

  return (
    <FormControl fullWidth size="small">
      <InputLabel id={labelId}>{label}</InputLabel>

      <Select
        labelId={labelId}
        label={label}
        value={value ?? ''}   // защита от undefined/null
        onChange={onChange}
      >
        {children}
      </Select>
    </FormControl>
  );
};

export default AppSelect;
