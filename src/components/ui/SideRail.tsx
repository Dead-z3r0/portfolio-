import React, { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'about', label: '01' },
  { id: 'projects', label: '02' },
  { id: 'arena', label: '03' },
  { id: 'experience', label: '04' },
  { id: 'skills', label: '05' },
  { id: 'contact', label: '06' },
];

export const SideRail: React.FC = () => {
  const [activeId, setActiveId] = useState('01');
  const [scrollProgress, setScrollProgress] = useState(0);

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
      <div className="text-[11px] font-bold text-accent-lime bg-black/60 px-2 py-1 rounded border border-white/10 backdrop-blur-sm">
        {activeId}
      </div>

      {/* Progress track */}
      <div className="w-[2px] h-32 bg-white/10 rounded-full relative overflow-hidden">
        <div
          className="w-full bg-accent-lime transition-all duration-150"
          style={{ height: `${scrollProgress}%` }}
        />
      </div>

      <div className="text-[9px] text-gray-500 tracking-widest uppercase rotate-90 origin-center mt-3">
        SYSTEM
      </div>
    </aside>
  );
};
