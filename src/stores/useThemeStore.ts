import { create } from 'zustand';

type ThemeMode = 'dark' | 'crt';

interface ThemeStore {
  theme: ThemeMode;
  soundEnabled: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleSound: () => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: 'dark',
  soundEnabled: true,
  setTheme: (theme) => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
      if (theme === 'crt') {
        document.documentElement.classList.add('crt-mode');
      } else {
        document.documentElement.classList.remove('crt-mode');
      }
    }
    set({ theme });
  },
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
}));
