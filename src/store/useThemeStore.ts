import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeMode } from '../types';
import { themes, ColorPalette } from '../theme/colors';

interface ThemeState {
  mode: ThemeMode;
  palette: ColorPalette;
  setMode: (mode: ThemeMode) => void;
  toggleDarkLight: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      mode: 'light',
      palette: themes.light,
      setMode: (mode: ThemeMode) => {
        set({ mode, palette: themes[mode] || themes.light });
      },
      toggleDarkLight: () => {
        const current = get().mode;
        const isCurrentDark = themes[current]?.isDark ?? false;
        const next: ThemeMode = isCurrentDark ? 'light' : 'dark';
        set({ mode: next, palette: themes[next] });
      },
    }),
    {
      name: 'kjv-theme-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        if (state && state.mode) {
          state.palette = themes[state.mode] || themes.light;
        }
      },
    }
  )
);
