import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion, MOTION_EASINGS } from '../../lib/motion';

interface DateRollLabelProps {
  date: string;
  className?: string;
}

export const DateRollLabel: React.FC<DateRollLabelProps> = ({ date, className = '' }) => {
  const prefersReduced = useReducedMotion();

  // Split date into segments (e.g. "OCT 2026", "—", "PRESENT")
  const segments = date.toUpperCase().split(' ');

  return (
    <div className={`font-mono font-black tracking-tight select-none ${className}`}>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        {segments.map((seg, sIdx) => (
          <span key={sIdx} className="inline-flex overflow-hidden relative leading-none py-1">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={`${seg}-${sIdx}`}
                initial={prefersReduced ? { opacity: 1, y: 0 } : { y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { y: '-110%', opacity: 0 }}
                transition={{
                  duration: prefersReduced ? 0.15 : 0.45,
                  delay: prefersReduced ? 0 : sIdx * 0.04,
                  ease: MOTION_EASINGS.easeOutExpo,
                }}
                className={`inline-block ${
                  seg === 'PRESENT'
                    ? 'text-accent-lime drop-shadow-[0_0_12px_rgba(198,255,61,0.4)]'
                    : seg === '–' || seg === '—' || seg === '-'
                    ? 'text-gray-600'
                    : 'text-white'
                }`}
              >
                {seg}
              </motion.span>
            </AnimatePresence>
          </span>
        ))}
      </div>
    </div>
  );
};
