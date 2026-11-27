import { useEffect, useState } from 'react';
import { useThemeStore } from '../stores/useThemeStore';
import { playSound } from '../lib/utils';

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp',
  'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight',
  'ArrowLeft', 'ArrowRight',
  'b', 'a'
];

export function useKonami() {
  const [index, setIndex] = useState(0);
  const [activated, setActivated] = useState(false);
  const { setTheme, theme } = useThemeStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input or textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      const key = e.key.toLowerCase();
      const targetKey = KONAMI_CODE[index].toLowerCase();

      if (key === targetKey) {
        const nextIndex = index + 1;
        playSound('key');
        if (nextIndex === KONAMI_CODE.length) {
          // Success! Toggle CRT mode
          setActivated(true);
          setTheme(theme === 'crt' ? 'dark' : 'crt');
          playSound('success');
          setIndex(0);
        } else {
          setIndex(nextIndex);
        }
      } else {
        setIndex(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [index, theme, setTheme]);

  return { activated };
}
