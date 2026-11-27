import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { playSound } from '../lib/utils';

export function useEasterEgg() {
  const [buffer, setBuffer] = useState('');
  const target = 'sudo hire abhishek';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Skip if active input element
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.key.length === 1) {
        const nextBuffer = (buffer + e.key.toLowerCase()).slice(-target.length);
        setBuffer(nextBuffer);

        if (nextBuffer === target) {
          playSound('success');
          
          // Trigger confetti of code colors (lime, cyan, silver, white)
          confetti({
            particleCount: 120,
            spread: 90,
            origin: { y: 0.6 },
            colors: ['#C6FF3D', '#38BDF8', '#E0E7FF', '#10B981', '#FFFFFF'],
          });

          // Scroll to contact section
          const contactEl = document.getElementById('contact');
          if (contactEl) {
            contactEl.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [buffer]);
}
