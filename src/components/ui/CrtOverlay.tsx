import React from 'react';
import { useThemeStore } from '../../stores/useThemeStore';

export const CrtOverlay: React.FC = () => {
  const { theme, setTheme } = useThemeStore();

  if (theme !== 'crt') return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      {/* Scanline bars */}
      <div className="absolute inset-0 crt-scanlines" />
      {/* Vignette edge curvature */}
      <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.85)]" />
      {/* Moving scan beam */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/[0.04] to-transparent h-32 animate-scanline" />
      
      {/* Top right indicator & exit button */}
      <div className="pointer-events-auto absolute top-4 right-4 z-[101] bg-black/80 border border-green-500/40 text-green-400 font-mono text-xs px-3 py-1.5 rounded-lg flex items-center gap-3">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
          CRT_PHOSPHOR_ACTIVE
        </span>
        <button
          onClick={() => setTheme('dark')}
          className="text-xs text-white/70 hover:text-white underline cursor-pointer"
        >
          [Exit CRT]
        </button>
      </div>
    </div>
  );
};
