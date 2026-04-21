import type { TaskPriority, TaskStatus } from '../types';

export const statusLabels: Record<TaskStatus, string> = {
  todo: 'К выполнению',
  in_progress: 'В процессе',
  done: 'Выполнено',
};

export const priorityLabels: Record<TaskPriority, string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
};

export const priorityColors: Record<TaskPriority, 'success' | 'warning' | 'error'> = {
  low: 'success',
  medium: 'warning',
  high: 'error',
};

export const statusColors: Record<TaskStatus, 'default' | 'primary' | 'success'> = {
  todo: 'default',
  in_progress: 'primary',
  done: 'success',
};
