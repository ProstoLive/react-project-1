import React from 'react';
import Box from '@mui/material/Box';
import Navbar from '../components/Navbar/Navbar';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import ErrorModal from '../components/ErrorModal/ErrorModal';

interface CommonWrapperProps {
  children: React.ReactNode;
}

const CommonWrapper: React.FC<CommonWrapperProps> = ({ children }) => {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {children}
      </Box>
      <LoadingSpinner />
      <ErrorModal />
    </Box>
  );
};

export default CommonWrapper;
