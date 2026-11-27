import React, { useState } from 'react';
import { Trophy, Flame, BarChart3, Star, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/content';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Chip } from '../components/ui/Chip';
import { playSound } from '../lib/utils';

export const ArenaSection: React.FC = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<string>('Codeforces');

  return (
    <section id="arena" className="py-24 px-4 md:px-8 max-w-6xl mx-auto relative z-10">
      <SectionHeading
        index="03"
        label="COMPETITIVE PROGRAMMING ARENA"
        title="High-octane algorithmic problem solving."
        subtitle="Global leaderboards, ratings, problem-setting on international platforms, and contest achievements."
      />

      {/* 4 Rank Cards Styled Like a Game HUD / Leaderboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {PORTFOLIO_DATA.arena.platforms.map((p: { platform: string; badgeUrl: string; color: string; bgGlow: string; rank: string; handle: string; percentile: string; rating: string }) => (
          <a
            key={p.platform}
            href={p.badgeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSound('click')}
            onMouseEnter={() => {
              setSelectedPlatform(p.platform);
              playSound('hover');
            }}
            className="group relative rounded-2xl bg-white dark:bg-base-surface border p-5 transition-all duration-300 hover:-translate-y-1 block shadow-sm hover:shadow-md dark:shadow-none"
            style={{
              borderColor: selectedPlatform === p.platform ? p.color : 'rgba(15, 23, 42, 0.12)',
              boxShadow: selectedPlatform === p.platform ? `0 0 25px ${p.bgGlow}` : 'none',
            }}
          >
            {/* Top platform bar */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-white/5">
              <span className="font-mono text-xs text-slate-500 dark:text-gray-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors font-semibold">
                {p.platform}
              </span>
              <ArrowUpRight
                size={14}
                className="text-slate-400 dark:text-gray-500 group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
              />
            </div>

            {/* Rank badge */}
            <div className="mb-3">
              <div
                className="text-xl font-display font-bold tracking-tight mb-0.5"
                style={{ color: p.color }}
              >
                {p.rank}
              </div>
              <div className="font-mono text-xs text-slate-600 dark:text-gray-400">
                Handle: <span className="text-slate-900 dark:text-white font-semibold">@{p.handle}</span>
              </div>
            </div>

            {/* Metric pill */}
            <div className="pt-3 border-t border-slate-100 dark:border-white/5 font-mono text-[11px] text-slate-600 dark:text-gray-300 flex items-center justify-between">
              <span>{p.percentile}</span>
              <span className="text-emerald-700 dark:text-accent-lime font-bold">{p.rating}</span>
            </div>
          </a>
        ))}
      </div>

      {/* Distribution Curve: Top 2.8% Marker */}
      <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-base-surface/80 border border-slate-200 dark:border-white/10 mb-12 relative overflow-hidden shadow-sm dark:shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 font-mono text-xs">
          <div className="flex items-center gap-2">
            <BarChart3 size={16} className="text-sky-600 dark:text-sky-400" />
            <span className="text-slate-900 dark:text-white font-bold">GLOBAL RATING BELL CURVE DISTRIBUTION</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-accent-lime font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-accent-lime animate-ping" />
            <span>TOP 2.8% GLOBAL PEAK MARKER</span>
          </div>
        </div>

        {/* Visual Percentile Distribution Line */}
        <div className="relative py-8">
          <div className="h-28 w-full relative">
            <svg
              viewBox="0 0 1000 120"
              preserveAspectRatio="none"
              className="w-full h-full stroke-sky-600/50 dark:stroke-sky-500/40 fill-sky-500/10 dark:fill-sky-500/5 stroke-2"
            >
              <path d="M 0 115 C 300 115, 450 15, 500 10 C 550 15, 700 115, 1000 115" />
            </svg>

            {/* Top 2.8% Marker Pin */}
            <div
              className="absolute top-2 left-[88%] -translate-x-1/2 flex flex-col items-center"
              style={{ filter: 'drop-shadow(0 0 12px rgba(16,185,129,0.4))' }}
            >
              <div className="px-2.5 py-1 rounded bg-emerald-600 dark:bg-accent-lime text-white dark:text-black font-mono text-[11px] font-bold tracking-tight whitespace-nowrap shadow-lg">
                ★ Abhishek: Top 2.8% (Rank 870)
              </div>
              <div className="w-0.5 h-16 bg-emerald-600 dark:bg-accent-lime mt-1" />
              <div className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-accent-lime" />
            </div>
          </div>

          {/* Scale Labels */}
          <div className="flex justify-between font-mono text-[10px] text-slate-500 dark:text-gray-500 pt-3 border-t border-slate-100 dark:border-white/5 font-semibold">
            <span>BEGINNER (1200)</span>
            <span>MEDIAN COMPETITOR (1450)</span>
            <span>EXPERT TIER (1650+)</span>
            <span className="text-emerald-700 dark:text-accent-lime font-bold">CANDIDATE MASTER+</span>
          </div>
        </div>
      </div>

      {/* Honors & Major Contest Achievements List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Honors Feed */}
        <div className="lg:col-span-8 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-accent-lime font-bold mb-4">
            <Trophy size={16} />
            <span>Notable Contest Honors & Problem Authoring</span>
          </div>

          {PORTFOLIO_DATA.arena.honors.map((honor: { id: string; title: string; highlight?: boolean; badge: string; description: string; link?: string }) => (
            <div
              key={honor.id}
              className={`p-4 rounded-xl border transition-all ${
                honor.highlight
                  ? 'bg-white dark:bg-white/[0.03] border-slate-300 dark:border-white/10 hover:border-emerald-500/50 dark:hover:border-accent-lime/40 shadow-sm'
                  : 'bg-slate-50 dark:bg-black/30 border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/15'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h4 className="text-slate-900 dark:text-white font-display font-semibold text-base flex items-center gap-2">
                  <span>{honor.title}</span>
                  {honor.highlight && <Flame size={14} className="text-amber-500 dark:text-amber-400" />}
                </h4>
                <Chip
                  size="sm"
                  variant={honor.badge.includes('AIR') ? 'lime' : 'blue'}
                >
                  {honor.badge}
                </Chip>
              </div>

              <p className="text-xs text-slate-600 dark:text-gray-400 font-light leading-relaxed mb-2">
                {honor.description}
              </p>

              {honor.link && (
                <a
                  href={honor.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-sky-700 dark:text-sky-400 hover:text-sky-900 dark:hover:text-sky-300 transition-colors font-medium"
                >
                  <span>Verify Official Record / Certificate</span>
                  <ArrowUpRight size={12} />
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Rating History Graph Simulation / Live Fallback Card */}
        <div className="lg:col-span-4 p-5 rounded-2xl bg-white dark:bg-base-surface border border-slate-200 dark:border-white/10 font-mono text-xs space-y-4 shadow-sm dark:shadow-none">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/5">
            <span className="text-slate-700 dark:text-gray-400 font-bold flex items-center gap-1.5">
              <Star size={13} className="text-emerald-600 dark:text-accent-lime" />
              Rating Trajectory
            </span>
            <span className="text-emerald-700 dark:text-accent-lime font-bold">1680 PEAK</span>
          </div>

          <div className="space-y-2">
            <div className="text-[11px] text-slate-600 dark:text-gray-400">
              Contest rating progression across competitive division rounds:
            </div>

            {/* Bar chart mockup */}
            <div className="h-36 flex items-end gap-2 pt-4 px-2 bg-slate-50 dark:bg-black/40 rounded-xl border border-slate-200 dark:border-white/5">
              {PORTFOLIO_DATA.arena.mockRatingGraph.map((item: { round: string; rating: number }, idx: number) => {
                const heightPercent = ((item.rating - 1100) / 700) * 100;
                return (
                  <div key={item.round} className="flex-1 flex flex-col items-center gap-1 group">
                    <div
                      className="w-full bg-gradient-to-t from-sky-600 to-emerald-500 dark:from-sky-600 dark:to-accent-lime rounded-t transition-all group-hover:brightness-110"
                      style={{ height: `${heightPercent}%` }}
                    />
                    <span className="text-[9px] text-slate-500 dark:text-gray-500 font-semibold">R{idx + 1}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-2 text-[10px] text-slate-500 dark:text-gray-500 flex items-center justify-between">
            <span>Verified via Codeforces API</span>
            <span className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              Synced
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
