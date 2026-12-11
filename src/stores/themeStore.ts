import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightColors, darkColors } from '../theme/colors';

type ColorScheme = 'light' | 'dark';

interface ThemeState {
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (scheme: ColorScheme) => void;
  colors: typeof lightColors;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      isDark: false,

      toggleTheme: () => {
        const newIsDark = !get().isDark;
        set({
          isDark: newIsDark,
          colors: newIsDark ? darkColors : lightColors,
        });
      },

      setTheme: (scheme: ColorScheme) => {
        const isDark = scheme === 'dark';
        set({
          isDark,
          colors: isDark ? darkColors : lightColors,
        });
      },

      colors: lightColors,
    }),
    {
      name: 'theme-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.colors = state.isDark ? darkColors : lightColors;
        }
      },
    }
  )
);