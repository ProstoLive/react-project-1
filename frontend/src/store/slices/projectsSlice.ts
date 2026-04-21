import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Project, CreateProjectPayload, UpdateProjectPayload } from '../../types';
import {
  getProjectsRequest,
  createProjectRequest,
  updateProjectRequest,
  deleteProjectRequest,
} from '../../api/projectsApi';
import { setLoading, showError } from './settingsSlice';
import { logout } from './userSlice';

interface ProjectsState {
  items: Project[];
}

const initialState: ProjectsState = {
  items: [],
};

export const fetchProjects = createAsyncThunk(
  'projects/fetchAll',
  async (_, { dispatch, rejectWithValue }) => {
    dispatch(setLoading(true));
    try {
      return await getProjectsRequest();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ошибка загрузки проектов';
      dispatch(showError(message));
      return rejectWithValue(message);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

export const createProject = createAsyncThunk(
  'projects/create',
  async (payload: CreateProjectPayload, { dispatch, rejectWithValue }) => {
    dispatch(setLoading(true));
    try {
      return await createProjectRequest(payload);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ошибка создания проекта';
      dispatch(showError(message));
      return rejectWithValue(message);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

export const updateProject = createAsyncThunk(
  'projects/update',
  async ({ id, payload }: { id: number; payload: UpdateProjectPayload }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading(true));
    try {
      return await updateProjectRequest(id, payload);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ошибка обновления проекта';
      dispatch(showError(message));
      return rejectWithValue(message);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

export const deleteProject = createAsyncThunk(
  'projects/delete',
  async (id: number, { dispatch, rejectWithValue }) => {
    dispatch(setLoading(true));
    try {
      await deleteProjectRequest(id);
      return id;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ошибка удаления проекта';
      dispatch(showError(message));
      return rejectWithValue(message);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateProject.fulfilled, (state, action) => {
        const idx = state.items.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
      })
      // Очищаем проекты при выходе (ссылка на userSlice.logout)
      .addCase(logout, (state) => {
        state.items = [];
      });
  },
});

export default projectsSlice.reducer;
