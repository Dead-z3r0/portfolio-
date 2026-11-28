import React, { useState } from 'react';
import { Trophy, ExternalLink } from 'lucide-react';
import { useReducedMotion } from '../../lib/motion';
import { playSound } from '../../lib/utils';

export interface HonorBadge {
  id: string;
  title: string;
  badge: string;
  highlightText: string;
  metric: string;
  category: string;
  link?: string;
  color: string;
}

export const HONORS_LIST: HonorBadge[] = [
  {
    id: 'eolymp-author',
    title: 'Eolymp Blitz Round 27',
    badge: 'Contest Author',
    highlightText: 'Problem Author & Editorialist',
    metric: '250+ Global Participants',
    category: 'International Authoring',
    link: 'https://eolymp.com/contests/br27',
    color: '#10B981', // Emerald
  },
  {
    id: 'codewars-air7',
    title: 'CODEWARS 2026 — IIT Jodhpur',
    badge: 'AIR 7',
    highlightText: 'All India Rank 7',
    metric: 'National Collegiate Round 1',
    category: 'National Olympiad',
    color: '#F59E0B', // Amber
  },
  {
    id: 'hackiiitv-winner',
    title: "HackIIITV '25 Winner",
    badge: '1st Place Winner',
    highlightText: 'Grand Champion',
    metric: 'Flagship IIIT Technical Hackathon',
    category: 'System Architecture',
    color: '#C6FF3D', // Acid Lime
  },
  {
    id: 'meta-hackercup-r2',
    title: 'Meta Hacker Cup 2025',
    badge: 'Round 2 Qualifier',
    highlightText: 'Global Rank 3,179',
    metric: 'Advanced into Round 2 Worldwide',
    category: 'Meta Global Contest',
    link: 'https://drive.google.com/file/d/1fwLa74y6LopTzTJCFVWPabPFSdgu1J2a/view?usp=sharing',
    color: '#3B82F6', // Royal Blue
  },
  {
    id: 'codeforces-round-1020',
    title: 'Codeforces Round 1020 (Div. 2)',
    badge: 'Top 2.8% Global',
    highlightText: 'Global Rank 870',
    metric: '30,417 International Coders',
    category: 'Live Division Round',
    link: 'https://codeforces.com/profile/SilverCrow429',
    color: '#818CF8', // Indigo
  },
];

export const HonorsMarquee: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate items for infinite seamless scroll
  const marqueeItems = [...HONORS_LIST, ...HONORS_LIST];

  return (
    <div className="w-full relative py-4 overflow-hidden rounded-2xl bg-[#0E1016] border border-white/10 shadow-2xl">
      {/* Background HUD Scanline & Grid */}
      <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

      {/* Marquee Header */}
      <div className="px-6 pb-3 mb-2 border-b border-white/5 flex items-center justify-between font-mono text-xs">
        <div className="flex items-center gap-2 text-accent-lime font-bold uppercase tracking-wider">
          <Trophy size={14} className="text-accent-lime" />
          <span>Contest Honors & Global Accolades</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-gray-500 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="hidden sm:inline">LIVE FEED · HOVER TO FREEZE</span>
        </div>
      </div>

      {/* Left and Right Fade Gradients */}
      <div className="absolute left-0 top-12 bottom-0 w-16 bg-gradient-to-r from-[#0E1016] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-12 bottom-0 w-16 bg-gradient-to-l from-[#0E1016] to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div
        className="w-full overflow-hidden cursor-default"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className={`flex gap-4 py-2 px-4 w-max ${
            prefersReduced ? 'overflow-x-auto max-w-full' : ''
          }`}
          style={
            prefersReduced
              ? {}
              : {
                  animation: `arenaMarquee 32s linear infinite`,
                  animationPlayState: isPaused ? 'paused' : 'running',
                }
          }
        >
          {marqueeItems.map((item, idx) => {
            const isClickable = !!item.link;

            const cardContent = (
              <div
                key={`${item.id}-${idx}`}
                onMouseEnter={() => playSound('hover')}
                className="group relative flex items-center gap-4 px-5 py-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-white/20 transition-all duration-300 min-w-[320px] max-w-[380px] select-none shadow-md"
              >
                {/* Glow pill accent */}
                <div
                  className="w-1.5 h-10 rounded-full shrink-0 group-hover:scale-y-110 transition-transform duration-300"
                  style={{ backgroundColor: item.color }}
                />

                {/* Content Body */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-tight uppercase"
                      style={{
                        backgroundColor: `${item.color}18`,
                        color: item.color,
                        border: `1px solid ${item.color}40`,
                      }}
                    >
                      {item.badge}
                    </span>
                    {isClickable && (
                      <ExternalLink
                        size={12}
                        className="text-gray-500 group-hover:text-white transition-colors"
                      />
                    )}
                  </div>

                  <h5 className="text-sm font-display font-semibold text-white truncate group-hover:text-white transition-colors">
                    {item.title}
                  </h5>

                  <p className="font-mono text-[11px] text-gray-400 truncate mt-0.5">
                    {item.metric}
                  </p>
                </div>
              </div>
            );

            return isClickable ? (
              <a
                key={`${item.id}-${idx}`}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound('click')}
                className="block"
                data-cursor="VERIFY"
              >
                {cardContent}
              </a>
            ) : (
              <div key={`${item.id}-${idx}`}>{cardContent}</div>
            );
          })}
        </div>
      </div>

      {/* Global CSS keyframe for smooth GPU marquee */}
      <style>{`
        @keyframes arenaMarquee {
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
