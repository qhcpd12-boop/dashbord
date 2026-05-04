import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Theme, Lang, UserSettings } from '../types/settings';

const initialState: UserSettings = {
  theme: 'light',
  lang: 'ko',
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    toggleLang: (state) => {
      state.lang = state.lang === 'ko' ? 'en' : 'ko';
    },
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload;
    },
    setLang: (state, action: PayloadAction<Lang>) => {
      state.lang = action.payload;
    }
  },
});

export const { toggleTheme, toggleLang, setTheme, setLang } = settingsSlice.actions;
export default settingsSlice.reducer;
