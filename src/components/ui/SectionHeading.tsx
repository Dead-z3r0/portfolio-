import React from 'react';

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
  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : ''} ${className}`}>
      {/* System index and label */}
      <div className={`inline-flex items-center gap-2 font-mono text-xs tracking-wider mb-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="text-emerald-600 dark:text-accent-lime font-bold">[{index}]</span>
        <span className="text-slate-500 dark:text-gray-400 uppercase tracking-widest">// {label}</span>
      </div>

      {/* Main Section Headline */}
      <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white mb-4">
        {title}
      </h2>

      {/* Subtitle / Context description */}
      {subtitle && (
        <p className="text-slate-600 dark:text-gray-400 text-base md:text-lg max-w-2xl font-light leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
