import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion, MOTION_EASINGS } from '../../lib/motion';

interface LiveCounterProps {
  current: number;
  total: number;
  className?: string;
}

export const LiveCounter: React.FC<LiveCounterProps> = ({ current, total, className = '' }) => {
  const prefersReduced = useReducedMotion();
  const currentFormatted = String(current).padStart(2, '0');
  const totalFormatted = String(total).padStart(2, '0');

  return (
    <div className={`font-mono text-xs font-bold tracking-widest flex items-center gap-1.5 ${className}`}>
      {/* Current rolling digits */}
      <span className="inline-flex overflow-hidden relative h-[1.3em] leading-none text-accent-lime">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={currentFormatted}
            initial={prefersReduced ? { opacity: 1, y: 0 } : { y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { y: '-100%', opacity: 0 }}
            transition={{ duration: 0.35, ease: MOTION_EASINGS.easeOutExpo }}
            className="inline-block"
          >
            {currentFormatted}
          </motion.span>
        </AnimatePresence>
      </span>

      <span className="text-gray-600 font-light">/</span>

      <span className="text-gray-400">{totalFormatted}</span>
    </div>
  );
};
