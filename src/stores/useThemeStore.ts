import { create } from 'zustand';

type ThemeMode = 'dark' | 'light' | 'crt';

interface ThemeStore {
  theme: ThemeMode;
  soundEnabled: boolean;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  toggleSound: () => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: 'dark',
  soundEnabled: true,
  toggleTheme: () =>
    set((state) => {
      const next = state.theme === 'dark' ? 'light' : 'dark';
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('dark', 'light', 'crt-mode');
        document.documentElement.classList.add(next);
      }
      return { theme: next };
    }),
  setTheme: (theme) => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('dark', 'light', 'crt-mode');
      if (theme === 'crt') {
        document.documentElement.classList.add('dark', 'crt-mode');
      } else {
        document.documentElement.classList.add(theme);
      }
    }
    set({ theme });
  },
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
}));
