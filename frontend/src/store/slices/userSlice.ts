import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { User, LoginCredentials, RegisterCredentials } from '../../types';
import { loginRequest, registerRequest } from '../../api/authApi';
import { getMeRequest, updateMeRequest } from '../../api/usersApi';
import { setToken, removeToken } from '../../utils/tokenStorage';
import { setLoading, showError } from './settingsSlice';
import type { UpdateUserPayload } from '../../types';

interface UserState {
  currentUser: User | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
}

const initialState: UserState = {
  currentUser: null,
  isAuthenticated: false,
  isInitialized: false,
};

export const loginUser = createAsyncThunk(
  'user/login',
  async (credentials: LoginCredentials, { dispatch, rejectWithValue }) => {
    dispatch(setLoading(true));
    try {
      const data = await loginRequest(credentials);
      setToken(data.access_token);
      return data.user;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ошибка авторизации';
      dispatch(showError(message));
      return rejectWithValue(message);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

export const registerUser = createAsyncThunk(
  'user/register',
  async (payload: RegisterCredentials, { dispatch, rejectWithValue }) => {
    dispatch(setLoading(true));
    try {
      const data = await registerRequest(payload);
      setToken(data.access_token);
      return data.user;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ошибка регистрации';
      dispatch(showError(message));
      return rejectWithValue(message);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

export const fetchMe = createAsyncThunk(
  'user/fetchMe',
  async (_, { dispatch, rejectWithValue }) => {
    dispatch(setLoading(true));
    try {
      return await getMeRequest();
    } catch (err: unknown) {
      removeToken();
      return rejectWithValue('');
    } finally {
      dispatch(setLoading(false));
    }
  }
);

export const updateMe = createAsyncThunk(
  'user/updateMe',
  async (payload: UpdateUserPayload, { dispatch, rejectWithValue }) => {
    dispatch(setLoading(true));
    try {
      return await updateMeRequest(payload);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Ошибка обновления профиля';
      dispatch(showError(message));
      return rejectWithValue(message);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logout(state) {
      state.currentUser = null;
      state.isAuthenticated = false;
      removeToken();
    },
    setInitialized(state) {
      state.isInitialized = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.fulfilled, (state, action) => {
        state.currentUser = action.payload;
        state.isAuthenticated = true;
        state.isInitialized = true;
      })
      .addCase(loginUser.rejected, (state) => {
        state.isInitialized = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.currentUser = action.payload;
        state.isAuthenticated = true;
        state.isInitialized = true;
      })
      .addCase(registerUser.rejected, (state) => {
        state.isInitialized = true;
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.currentUser = action.payload;
        state.isAuthenticated = true;
        state.isInitialized = true;
      })
      .addCase(fetchMe.rejected, (state) => {
        state.isAuthenticated = false;
        state.isInitialized = true;
      })
      .addCase(updateMe.fulfilled, (state, action) => {
        state.currentUser = action.payload;
      });
  },
});

export const { logout, setInitialized } = userSlice.actions;
export default userSlice.reducer;
