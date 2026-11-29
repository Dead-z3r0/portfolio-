import React, { useEffect, useState } from 'react';
import { useViewCount } from './ViewCounter';

const SECTIONS = [
  { id: 'experience', label: '01' },
  { id: 'ai-chat', label: 'AI' },
  { id: 'about', label: '02' },
  { id: 'what-i-do', label: '03' },
  { id: 'projects', label: '04' },
  { id: 'arena', label: '05' },
  { id: 'skills', label: '06' },
  { id: 'contact', label: '08' },
];

export const SideRail: React.FC = () => {
  const [activeId, setActiveId] = useState('01');
  const [scrollProgress, setScrollProgress] = useState(0);
  const { views } = useViewCount();

  useEffect(() => {
    const handleScroll = () => {
      // Calculate total page scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);

      // Determine active section
      const scrollPos = window.scrollY + 300;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && scrollPos >= el.offsetTop) {
          setActiveId(SECTIONS[i].label);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <aside
      aria-hidden="true"
      className="hidden xl:flex fixed right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-4 font-mono select-none"
    >
      {/* Current active section number badge */}
      <div className="text-[11px] font-bold text-emerald-700 dark:text-accent-lime bg-white/90 dark:bg-black/60 px-2 py-1 rounded border border-slate-300 dark:border-white/10 shadow-sm backdrop-blur-sm">
        {activeId}
      </div>

      {/* Progress track */}
      <div className="w-[2px] h-32 bg-slate-200 dark:bg-white/10 rounded-full relative overflow-hidden">
        <div
          className="w-full bg-emerald-600 dark:bg-accent-lime transition-all duration-150"
          style={{ height: `${scrollProgress}%` }}
        />
      </div>

      <div className="text-[9px] text-slate-400 dark:text-gray-500 tracking-widest uppercase rotate-90 origin-center mt-3 font-semibold">
        SYSTEM
      </div>

      {/* Visitor counter tracker */}
      <div
        className="flex flex-col items-center gap-0.5 mt-7 pt-2 border-t border-white/10 select-none group cursor-default"
        title="Verified Portfolio Visitors"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-accent-lime shadow-[0_0_6px_#ccff00] animate-pulse" />
        <span className="text-[10px] font-bold text-gray-200 group-hover:text-accent-lime transition-colors mt-0.5">
          {views.toLocaleString()}
        </span>
        <span className="text-[7.5px] text-gray-500 uppercase tracking-widest">
          VISITS
        </span>
      </div>
    </aside>
  );
};
