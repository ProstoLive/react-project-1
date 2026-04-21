import axiosInstance from './axiosInstance';
import type { User, UpdateUserPayload } from '../types';

export const getMeRequest = (): Promise<User> =>
  axiosInstance.get<User>('/users/me').then((r) => r.data);

export const updateMeRequest = (payload: UpdateUserPayload): Promise<User> =>
  axiosInstance.put<User>('/users/me', payload).then((r) => r.data);
