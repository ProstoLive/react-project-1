import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { TaskFilters } from '../../types';
import { logout } from './userSlice';

const initialState: TaskFilters = {
  status: 'all',
  priority: 'all',
  project_id: null,
  search: '',
};

// Этот слайс ссылается на userSlice и использует его action logout
const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setStatusFilter(state, action: PayloadAction<TaskFilters['status']>) {
      state.status = action.payload;
    },
    setPriorityFilter(state, action: PayloadAction<TaskFilters['priority']>) {
      state.priority = action.payload;
    },
    setProjectFilter(state, action: PayloadAction<number | null>) {
      state.project_id = action.payload;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logout, () => initialState);
  },
});

export const {
  setStatusFilter,
  setPriorityFilter,
  setProjectFilter,
  setSearch,
  resetFilters,
} = filtersSlice.actions;
export default filtersSlice.reducer;
