import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion, MOTION_EASINGS } from '../../lib/motion';

interface DateRollLabelProps {
  date: string;
  className?: string;
}

export const DateRollLabel: React.FC<DateRollLabelProps> = ({ date, className = '' }) => {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`font-mono font-black tracking-tight select-none overflow-hidden ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={date}
          initial={prefersReduced ? { opacity: 1, y: 0 } : { y: '110%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { y: '-110%', opacity: 0 }}
          transition={{ duration: 0.45, ease: MOTION_EASINGS.easeOutExpo }}
          className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-1"
        >
          {date.toUpperCase().split(' ').map((seg, sIdx) => (
            <span
              key={`${seg}-${sIdx}`}
              className={
                seg === 'PRESENT'
                  ? 'text-accent-lime drop-shadow-[0_0_12px_rgba(198,255,61,0.4)]'
                  : seg === '–' || seg === '—' || seg === '-'
                  ? 'text-gray-600'
                  : 'text-white'
              }
            >
              {seg}
            </span>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
