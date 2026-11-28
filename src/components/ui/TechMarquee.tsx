import React, { useState } from 'react';
import { useReducedMotion } from '../../lib/motion';

interface ToolItem {
  name: string;
  category: string;
}

export const TechMarquee: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [isSlowed, setIsSlowed] = useState(false);

  const TOOLS: ToolItem[] = [
    { name: 'C/C++', category: 'High-Perf Core' },
    { name: 'Python', category: 'Quant & ML' },
    { name: 'TypeScript', category: 'Type Safety' },
    { name: 'React', category: 'Reactive UI' },
    { name: 'Node.js', category: 'Async Runtime' },
    { name: 'WebGPU', category: 'Client Hardware AI' },
    { name: 'SQLite (WAL)', category: 'Atomic Storage' },
    { name: 'MongoDB Atlas', category: 'Sharded Store' },
    { name: 'Docker', category: 'Containerization' },
    { name: 'WebSockets', category: 'Real-Time duplex' },
    { name: 'Zustand', category: 'Atomic State' },
    { name: 'Hugging Face', category: 'Transformers' },
    { name: 'Redis', category: 'In-Memory Cache' },
    { name: 'Git', category: 'VCS Pipeline' },
    { name: 'Tailwind CSS', category: 'Design Systems' },
    { name: 'Express.js', category: 'REST Microservices' },
  ];

  // Duplicate for seamless infinite loop
  const marqueeItems = [...TOOLS, ...TOOLS];

  return (
    <div className="w-full py-10 relative overflow-hidden border-y border-white/5 bg-[#07080B]/50 select-none">
      {/* Edge gradient mask for smooth fade */}
      <div
        className="w-full overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
        }}
        onMouseEnter={() => setIsSlowed(true)}
        onMouseLeave={() => setIsSlowed(false)}
      >
        <div
          className={`flex gap-6 sm:gap-10 py-2 w-max items-center ${
            prefersReduced ? 'overflow-x-auto max-w-full' : ''
          }`}
          style={
            prefersReduced
              ? {}
              : {
                  animation: `techMarqueeScroll ${isSlowed ? '70s' : '28s'} linear infinite`,
                  transition: 'animation-duration 0.5s ease',
                }
          }
        >
          {marqueeItems.map((tool, idx) => (
            <div
              key={`${tool.name}-${idx}`}
              className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 hover:border-white/15 transition-all duration-300 group cursor-default"
            >
              <span className="font-mono text-sm sm:text-base font-bold text-gray-400 group-hover:text-white transition-colors tracking-tight">
                {tool.name}
              </span>
              <span className="font-mono text-[10px] text-gray-600 group-hover:text-accent-lime transition-colors uppercase">
                // {tool.category}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes techMarqueeScroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
      `}</style>
    </div>
  );
};
