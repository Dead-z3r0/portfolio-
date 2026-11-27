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
    default: 'bg-white/[0.04] text-gray-300 border border-white/[0.08]',
    active: 'bg-accent-lime/10 text-accent-lime border border-accent-lime/30 font-medium',
    lime: 'bg-[#C6FF3D]/10 text-[#C6FF3D] border border-[#C6FF3D]/30',
    blue: 'bg-sky-500/10 text-sky-400 border border-sky-500/30',
    purple: 'bg-purple-500/10 text-purple-300 border border-purple-500/30',
    orange: 'bg-amber-500/10 text-amber-300 border border-amber-500/30',
    outline: 'bg-transparent text-gray-400 border border-white/10 hover:border-white/20',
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
