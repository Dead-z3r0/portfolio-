import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion, MOTION_EASINGS } from '../../lib/motion';

interface SectionHeadingProps {
  index: string; // e.g. "01"
  label: string; // e.g. "FEATURED WORK"
  title: string; // e.g. "High-throughput engines & client AI."
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  label,
  title,
  subtitle,
  align = 'left',
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  // Split title into lines: if manual newline or split by punctuation / length
  const titleLines = useMemo(() => {
    if (title.includes('\n')) return title.split('\n');
    // If long title, split on sentence clauses or keep natural wrap
    const parts = title.split(' & ');
    if (parts.length === 2) {
      return [`${parts[0]} &`, parts[1]];
    }
    return [title];
  }, [title]);

  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : ''} ${className}`}>
      {/* System index and label */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: MOTION_EASINGS.easeOutExpo }}
        className={`inline-flex items-center gap-2 font-mono text-xs tracking-wider mb-3 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="text-accent-lime font-bold">[{index}]</span>
        <span className="text-gray-400 uppercase tracking-widest">// {label}</span>
      </motion.div>

      {/* Main Section Headline: Line-by-Line Masked Reveal with 80ms stagger */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white mb-4">
        {titleLines.map((line, lIdx) => (
          <div key={lIdx} className="overflow-hidden leading-[1.12] py-0.5">
            <motion.div
              initial={prefersReduced ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReduced ? 0.2 : 0.85,
                delay: prefersReduced ? 0 : lIdx * 0.08, // 80ms stagger
                ease: MOTION_EASINGS.easeOutExpo,
              }}
            >
              {line}
            </motion.div>
          </div>
        ))}
      </h2>

      {/* Subtitle / Context description */}
      {subtitle && (
        <motion.p
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.8,
            delay: prefersReduced ? 0 : 0.16 + titleLines.length * 0.08,
            ease: MOTION_EASINGS.easeOutExpo,
          }}
          className={`text-gray-400 text-base md:text-lg max-w-2xl font-light leading-relaxed ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};
