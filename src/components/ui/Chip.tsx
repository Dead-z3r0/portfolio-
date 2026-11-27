import React from 'react';

interface ChipProps {
  children: React.ReactNode;
  variant?: 'default' | 'active' | 'lime' | 'blue' | 'purple' | 'orange' | 'outline';
  size?: 'sm' | 'md';
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
}

export const Chip: React.FC<ChipProps> = ({
  children,
  variant = 'default',
  size = 'md',
  onClick,
  className = '',
  icon,
}) => {
  const sizeClasses = {
    sm: 'text-[11px] px-2.5 py-0.5',
    md: 'text-xs px-3 py-1',
  };

  const variantClasses = {
    default: 'bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-gray-300 border border-slate-300 dark:border-white/[0.08]',
    active: 'bg-emerald-500/15 dark:bg-accent-lime/10 text-emerald-800 dark:text-accent-lime border border-emerald-500/40 dark:border-accent-lime/30 font-medium',
    lime: 'bg-emerald-500/15 dark:bg-[#C6FF3D]/10 text-emerald-800 dark:text-[#C6FF3D] border border-emerald-500/40 dark:border-[#C6FF3D]/30',
    blue: 'bg-sky-500/15 dark:bg-sky-500/10 text-sky-800 dark:text-sky-400 border border-sky-500/40 dark:border-sky-500/30',
    purple: 'bg-purple-500/15 dark:bg-purple-500/10 text-purple-800 dark:text-purple-300 border border-purple-500/40 dark:border-purple-500/30',
    orange: 'bg-amber-500/15 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/40 dark:border-amber-500/30',
    outline: 'bg-transparent text-slate-600 dark:text-gray-400 border border-slate-300 dark:border-white/10 hover:border-slate-400 dark:hover:border-white/20',
  };

  return (
    <span
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full font-mono transition-colors ${sizeClasses[size]} ${variantClasses[variant]} ${
        onClick ? 'cursor-pointer hover:border-white/30 active:scale-95' : ''
      } ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
