import axiosInstance from './axiosInstance';
import type { Task, CreateTaskPayload, UpdateTaskPayload } from '../types';

export const getTasksRequest = (): Promise<Task[]> =>
  axiosInstance.get<Task[]>('/tasks').then((r) => r.data);

export const getTaskRequest = (id: number): Promise<Task> =>
  axiosInstance.get<Task>(`/tasks/${id}`).then((r) => r.data);

export const createTaskRequest = (payload: CreateTaskPayload): Promise<Task> =>
  axiosInstance.post<Task>('/tasks', payload).then((r) => r.data);

export const updateTaskRequest = (id: number, payload: UpdateTaskPayload): Promise<Task> =>
  axiosInstance.put<Task>(`/tasks/${id}`, payload).then((r) => r.data);

export const patchTaskRequest = (id: number, payload: UpdateTaskPayload): Promise<Task> =>
  axiosInstance.patch<Task>(`/tasks/${id}`, payload).then((r) => r.data);

export const deleteTaskRequest = (id: number): Promise<void> =>
  axiosInstance.delete(`/tasks/${id}`).then(() => undefined);
