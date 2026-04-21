export interface User {
  id: number;
  username: string;
  email: string;
  full_name: string;
  created_at: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterCredentials {
  username: string;
  email: string;
  full_name: string;
  password: string;
}

export interface UpdateUserPayload {
  full_name?: string;
  email?: string;
}

export type TaskStatus = 'todo' | 'in_progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  project_id: number | null;
  user_id: number;
  created_at: string;
  updated_at: string;
}

export interface CreateTaskPayload {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  project_id: number | null;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  project_id?: number | null;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  color: string;
  user_id: number;
  created_at: string;
}

export interface CreateProjectPayload {
  name: string;
  description: string;
  color: string;
}

export interface UpdateProjectPayload {
  name?: string;
  description?: string;
  color?: string;
}

export interface ApiError {
  detail: string;
}

export interface TaskFilters {
  status: TaskStatus | 'all';
  priority: TaskPriority | 'all';
  project_id: number | null;
  search: string;
}
