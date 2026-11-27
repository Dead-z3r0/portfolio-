import { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins safely
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Global Motion Design System Tokens
 */
export const MOTION_EASINGS = {
  // ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)
  easeOutExpo: [0.16, 1, 0.3, 1] as [number, number, number, number],
  easeOutExpoCss: 'cubic-bezier(0.16, 1, 0.3, 1)',
  easeOutExpoGsap: 'expo.out',

  // ease-in-out-quart: cubic-bezier(0.76, 0, 0.24, 1)
  easeInOutQuart: [0.76, 0, 0.24, 1] as [number, number, number, number],
  easeInOutQuartCss: 'cubic-bezier(0.76, 0, 0.24, 1)',
  easeInOutQuartGsap: 'power4.inOut',
};

export const MOTION_DURATIONS = {
  fast: 0.25, // Micro-interactions, hover states, toggles
  base: 0.6,  // Standard UI transitions, card reveals, dropdowns
  slow: 1.1,  // Editorial hero reveals, modal sheets, full-page transitions
};

export const MOTION_STAGGERS = {
  fast: 0.05, // Characters, icons, dense lists
  base: 0.1,  // Words, grid items, navigation links
  slow: 0.2,  // Major section blocks, cards
};

/**
 * Hook to detect and listen for prefers-reduced-motion
 */
export function useReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReduced(e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  return prefersReduced;
}

/**
 * Helper to check if client hardware is considered low-end
 * (e.g., <= 4 logical CPU cores or reduced motion preference)
 */
export function isLowEndDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lowConcurrency = typeof navigator !== 'undefined' && navigator.hardwareConcurrency ? navigator.hardwareConcurrency <= 4 : false;
  return isReducedMotion || lowConcurrency;
}

/**
 * Standard Framer Motion reveal variants built with the design tokens
 */
export const revealVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: (customDuration?: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: customDuration || MOTION_DURATIONS.base,
      ease: MOTION_EASINGS.easeOutExpo,
    },
  }),
};
