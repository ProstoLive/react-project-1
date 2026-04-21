import axiosInstance from './axiosInstance';
import type { Project, CreateProjectPayload, UpdateProjectPayload } from '../types';

export const getProjectsRequest = (): Promise<Project[]> =>
  axiosInstance.get<Project[]>('/projects').then((r) => r.data);

export const createProjectRequest = (payload: CreateProjectPayload): Promise<Project> =>
  axiosInstance.post<Project>('/projects', payload).then((r) => r.data);

export const updateProjectRequest = (id: number, payload: UpdateProjectPayload): Promise<Project> =>
  axiosInstance.put<Project>(`/projects/${id}`, payload).then((r) => r.data);

export const deleteProjectRequest = (id: number): Promise<void> =>
  axiosInstance.delete(`/projects/${id}`).then(() => undefined);
