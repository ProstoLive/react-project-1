import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchMe } from '../store/slices/userSlice';
import { getToken } from '../utils/tokenStorage';

export const PUBLIC_PATHS = ['/', '/login', '/register'];

interface AuthWrapperProps {
  children: React.ReactNode;
}

const AuthWrapper: React.FC<AuthWrapperProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, isInitialized } = useAppSelector((s) => s.user);
  const { pathname } = useLocation();

  useEffect(() => {
    if (PUBLIC_PATHS.includes(pathname)) return;
    const token = getToken();
    if (token && !isInitialized) {
      dispatch(fetchMe());
    }
  }, [pathname]);

  if (PUBLIC_PATHS.includes(pathname)) {
    if (getToken()) return <Navigate to="/profile" replace />;
    return <>{children}</>;
  }

  if (!getToken()) return <Navigate to="/login" replace />;

  if (!isInitialized) return null;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return <>{children}</>;
};

export default AuthWrapper;
