import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, Flame } from 'lucide-react';
import { useReducedMotion, MOTION_EASINGS } from '../../lib/motion';
import { CountUp } from '../ui/CountUp';

export const PercentileBellCurve: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      setIsInView(true);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReduced]);

  // Standard Normal Bell Curve coordinates
  // Width: 1000, Height: 150
  // Left: 0 (Beginner), Center peak: 500 (Median), Right: 880 (Top 2.8% Expert/Candidate Master)
  const curvePath =
    'M 20,135 C 200,135 340,130 430,70 C 470,42 490,15 500,15 C 510,15 530,42 570,70 C 660,130 800,135 980,135';

  return (
    <div
      ref={containerRef}
      className="p-6 md:p-8 rounded-2xl bg-[#0E1016] border border-white/10 relative overflow-hidden shadow-2xl"
    >
      {/* Background Subtle Cyber Grid */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#38bdf8_1px,transparent_1px),linear-gradient(to_bottom,#38bdf8_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Header HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 font-mono text-xs relative z-10">
        <div className="flex items-center gap-2 text-sky-400 font-bold">
          <BarChart2 size={16} />
          <span>GLOBAL COMPETITIVE PERCENTILE DISTRIBUTION</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-accent-lime font-bold">
          <span className="w-2 h-2 rounded-full bg-accent-lime animate-ping" />
          <span>
            PEAK: <CountUp end={2.8} decimals={1} prefix="TOP " suffix="%" />
          </span>
        </div>
      </div>

      {/* Bell Curve Visual Arena */}
      <div className="relative pt-6 pb-2">
        <div className="h-40 w-full relative">
          <svg
            viewBox="0 0 1000 150"
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient id="bellGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#818CF8" stopOpacity="0.25" />
                <stop offset="85%" stopColor="#C6FF3D" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="curveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="50%" stopColor="#818CF8" />
                <stop offset="85%" stopColor="#C6FF3D" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>

            {/* Shaded Area Under Curve */}
            <motion.path
              d={`${curvePath} L 980,145 L 20,145 Z`}
              fill="url(#bellGradient)"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1.2, delay: 0.6 }}
            />

            {/* Animated SVG Curve Line via pathLength / strokeDashoffset */}
            <motion.path
              d={curvePath}
              fill="none"
              stroke="url(#curveStroke)"
              strokeWidth="3.5"
              strokeLinecap="round"
              initial={prefersReduced ? { pathLength: 1 as any } : { pathLength: 0 as any }}
              animate={isInView ? { pathLength: 1 as any } : { pathLength: 0 as any }}
              transition={{ duration: 1.8, ease: MOTION_EASINGS.easeOutExpo }}
            />
          </svg>

          {/* Marker Pin: Slides along and lands at Top 2.8% (X: 87.5%, Y: 112px from bottom) */}
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 1, left: '87%' }
                : { opacity: 0, left: '50%' }
            }
            animate={
              isInView
                ? { opacity: 1, left: '87%' }
                : { opacity: 0, left: '50%' }
            }
            transition={{
              duration: 1.5,
              delay: 0.7,
              ease: MOTION_EASINGS.easeOutExpo,
            }}
            className="absolute top-0 -translate-x-1/2 flex flex-col items-center pointer-events-none"
            style={{ filter: 'drop-shadow(0 0 16px rgba(198, 255, 61, 0.45))' }}
          >
            {/* Tooltip Badge */}
            <motion.div
              initial={prefersReduced ? { scale: 1 } : { scale: 0, y: 10 }}
              animate={isInView ? { scale: 1, y: 0 } : { scale: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 1.4, ease: 'backOut' }}
              className="px-3.5 py-1.5 rounded-lg bg-[#C6FF3D] text-black font-mono text-[11px] font-bold tracking-tight whitespace-nowrap shadow-xl flex items-center gap-1.5"
            >
              <Flame size={13} className="text-black" />
              <span>Rank 870 / 30,417 · Codeforces Round 1020</span>
            </motion.div>

            {/* Glowing Stem & Needle */}
            <div className="w-[2px] h-20 bg-gradient-to-b from-[#C6FF3D] to-transparent mt-1" />
            <div className="w-3 h-3 rounded-full bg-[#C6FF3D] border-2 border-black animate-pulse shadow-lg" />
          </motion.div>
        </div>

        {/* Competitor Scale HUD Rail */}
        <div className="flex justify-between font-mono text-[11px] text-gray-400 pt-4 border-t border-white/5 font-semibold">
          <span>BEGINNER (1200)</span>
          <span className="hidden sm:inline">MEDIAN (1450)</span>
          <span className="text-blue-400">EXPERT (1600+)</span>
          <span className="text-accent-lime font-bold">TOP 2.8% (RANK 870)</span>
        </div>
      </div>
    </div>
  );
};
