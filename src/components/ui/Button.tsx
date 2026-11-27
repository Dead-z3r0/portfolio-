import React, { useRef } from 'react';
import { playSound } from '../../lib/utils';
import { useCursorStore } from '../../stores/useCursorStore';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'outline' | 'electric' | 'subtle';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
  magnetic?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  className = '',
  onClick,
  magnetic = true,
  ...props
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const { setCursorType, resetCursor } = useCursorStore();

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!magnetic || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    btnRef.current.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  };

  const handleMouseLeave = () => {
    if (btnRef.current) {
      btnRef.current.style.transform = 'translate(0px, 0px)';
    }
    resetCursor();
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playSound('click');
    if (onClick) onClick(e);
  };

  const sizeClasses = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5 rounded-lg',
    md: 'text-sm px-5 py-2.5 gap-2 rounded-xl',
    lg: 'text-base px-7 py-3.5 gap-3 rounded-xl font-medium tracking-wide',
  };

  const variantClasses = {
    primary:
      'bg-accent-lime text-black font-semibold hover:bg-[#d4ff66] shadow-[0_0_24px_rgba(198,255,61,0.25)] hover:shadow-[0_0_36px_rgba(198,255,61,0.45)] border border-slate-900/10 dark:border-transparent active:scale-[0.98]',
    electric:
      'bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold hover:from-blue-500 hover:to-cyan-400 shadow-[0_0_24px_rgba(56,189,248,0.3)] active:scale-[0.98]',
    ghost:
      'bg-white dark:bg-base-surface/80 hover:bg-slate-100 dark:hover:bg-base-raised text-slate-800 dark:text-gray-200 border border-slate-300 dark:border-white/10 hover:border-slate-400 dark:hover:border-white/20 active:scale-[0.98]',
    outline:
      'bg-transparent hover:bg-slate-100 dark:hover:bg-white/[0.04] text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-white/15 hover:border-sky-500/50 dark:hover:border-accent-blue/50 active:scale-[0.98]',
    subtle:
      'bg-slate-100 dark:bg-white/[0.03] hover:bg-slate-200 dark:hover:bg-white/[0.08] text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-gray-100 border border-slate-200 dark:border-white/5 active:scale-[0.98]',
  };

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        playSound('hover');
        setCursorType('hover');
      }}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className={`relative inline-flex items-center justify-center transition-all duration-200 cursor-pointer select-none font-mono ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};
