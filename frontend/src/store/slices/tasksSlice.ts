import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Task, CreateTaskPayload, UpdateTaskPayload } from '../../types';
import {
  getTasksRequest,
  getTaskRequest,
  createTaskRequest,
  updateTaskRequest,
  patchTaskRequest,
  deleteTaskRequest,
} from '../../api/tasksApi';
import { setLoading, showError } from './settingsSlice';
// Использует logout из userSlice для очистки задач при выходе
import { logout } from './userSlice';

interface TasksState {
  items: Task[];
  currentTask: Task | null;
}

const initialState: TasksState = {
  items: [],
  currentTask: null,
};

export const fetchTasks = createAsyncThunk(
  'tasks/fetchAll',
  async (_, { dispatch, rejectWithValue }) => {
    dispatch(setLoading(true));
    try {
      return await getTasksRequest();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ошибка загрузки задач';
      dispatch(showError(message));
      return rejectWithValue(message);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

export const fetchTask = createAsyncThunk(
  'tasks/fetchOne',
  async (id: number, { dispatch, rejectWithValue }) => {
    dispatch(setLoading(true));
    try {
      return await getTaskRequest(id);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ошибка загрузки задачи';
      dispatch(showError(message));
      return rejectWithValue(message);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

export const createTask = createAsyncThunk(
  'tasks/create',
  async (payload: CreateTaskPayload, { dispatch, rejectWithValue }) => {
    dispatch(setLoading(true));
    try {
      return await createTaskRequest(payload);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ошибка создания задачи';
      dispatch(showError(message));
      return rejectWithValue(message);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

export const updateTask = createAsyncThunk(
  'tasks/update',
  async ({ id, payload }: { id: number; payload: UpdateTaskPayload }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading(true));
    try {
      return await updateTaskRequest(id, payload);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ошибка обновления задачи';
      dispatch(showError(message));
      return rejectWithValue(message);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

export const patchTask = createAsyncThunk(
  'tasks/patch',
  async ({ id, payload }: { id: number; payload: UpdateTaskPayload }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading(true));
    try {
      return await patchTaskRequest(id, payload);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ошибка обновления задачи';
      dispatch(showError(message));
      return rejectWithValue(message);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

export const deleteTask = createAsyncThunk(
  'tasks/delete',
  async (id: number, { dispatch, rejectWithValue }) => {
    dispatch(setLoading(true));
    try {
      await deleteTaskRequest(id);
      return id;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ошибка удаления задачи';
      dispatch(showError(message));
      return rejectWithValue(message);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    clearCurrentTask(state) {
      state.currentTask = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(fetchTask.fulfilled, (state, action) => {
        state.currentTask = action.payload;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const idx = state.items.findIndex((t) => t.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
        if (state.currentTask?.id === action.payload.id) state.currentTask = action.payload;
      })
      .addCase(patchTask.fulfilled, (state, action) => {
        const idx = state.items.findIndex((t) => t.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
        if (state.currentTask?.id === action.payload.id) state.currentTask = action.payload;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
        if (state.currentTask?.id === action.payload) state.currentTask = null;
      })
      // Очищаем задачи при выходе пользователя (ссылка на userSlice.logout)
      .addCase(logout, (state) => {
        state.items = [];
        state.currentTask = null;
      });
  },
});

export const { clearCurrentTask } = tasksSlice.actions;
export default tasksSlice.reducer;
