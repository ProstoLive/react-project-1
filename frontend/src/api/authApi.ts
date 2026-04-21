import axiosInstance from './axiosInstance';
import type { AuthResponse, LoginCredentials, RegisterCredentials } from '../types';

export const loginRequest = (credentials: LoginCredentials): Promise<AuthResponse> =>
  axiosInstance
    .post<AuthResponse>('/auth/login', new URLSearchParams({
      username: credentials.username,
      password: credentials.password,
    }), { headers: { 
      'Content-Type': 'application/x-www-form-urlencoded',
      'Access-Control-Allow-Origin': '*'} })
    .then((r) => r.data);

export const registerRequest = (payload: RegisterCredentials): Promise<AuthResponse> =>
  axiosInstance.post<AuthResponse>('/auth/register', payload).then((r) => r.data);
