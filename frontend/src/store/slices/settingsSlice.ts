import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface SettingsState {
  isLoading: boolean;
  errorMessage: string | null;
  isErrorModalOpen: boolean;
}

const initialState: SettingsState = {
  isLoading: false,
  errorMessage: null,
  isErrorModalOpen: false,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    showError(state, action: PayloadAction<string>) {
      state.errorMessage = action.payload;
      state.isErrorModalOpen = true;
    },
    closeErrorModal(state) {
      state.errorMessage = null;
      state.isErrorModalOpen = false;
    },
  },
});

export const { setLoading, showError, closeErrorModal } = settingsSlice.actions;
export default settingsSlice.reducer;
