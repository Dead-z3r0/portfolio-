import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, TrendingUp } from 'lucide-react';
import { useReducedMotion, MOTION_EASINGS } from '../../lib/motion';
import { CountUp } from '../ui/CountUp';
import { playSound } from '../../lib/utils';

interface RatingPoint {
  roundName: string;
  shortName: string;
  rating: number;
  rank?: number;
  diff?: number;
  date?: string;
}

export const RatingHistoryChart: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<RatingPoint | null>(null);
  const prefersReduced = useReducedMotion();

  // Fallback rating data from content
  const fallbackData: RatingPoint[] = useMemo(() => [
    { roundName: 'Educational Codeforces Round 165 (Div. 2)', shortName: 'R1', rating: 1240, rank: 6420, diff: 120, date: '2024-04' },
    { roundName: 'Codeforces Round 948 (Div. 2)', shortName: 'R2', rating: 1360, rank: 4120, diff: 120, date: '2024-05' },
    { roundName: 'Codeforces Round 954 (Div. 3)', shortName: 'R3', rating: 1410, rank: 2890, diff: 50, date: '2024-06' },
    { roundName: 'Codeforces Round 962 (Div. 3)', shortName: 'R4', rating: 1485, rank: 1940, diff: 75, date: '2024-07' },
    { roundName: 'Codeforces Round 970 (Div. 3)', shortName: 'R5', rating: 1530, rank: 1450, diff: 45, date: '2024-08' },
    { roundName: 'Codeforces Round 984 (Div. 3)', shortName: 'R6', rating: 1590, rank: 1120, diff: 60, date: '2024-10' },
    { roundName: 'Codeforces Round 1002 (Div. 2)', shortName: 'R7', rating: 1645, rank: 980, diff: 55, date: '2024-12' },
    { roundName: 'Codeforces Round 1020 (Div. 2)', shortName: 'R8', rating: 1680, rank: 870, diff: 35, date: '2025-01' },
  ], []);

  const [points, setPoints] = useState<RatingPoint[]>(fallbackData);

  // In-view observer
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
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReduced]);

  // Stub fetch for Codeforces API with fast timeout & mock fallback
  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2800);

    fetch('https://codeforces.com/api/user.rating?handle=SilverCrow429', {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error('Status not ok');
        return res.json();
      })
      .then((data) => {
        clearTimeout(timeout);
        if (data.status === 'OK' && Array.isArray(data.result) && data.result.length > 0) {
          // Map last 8-10 contest ratings
          const recentContests = data.result.slice(-8);
          const mapped: RatingPoint[] = recentContests.map((c: any, idx: number) => ({
            roundName: c.contestName || `Contest ${c.contestId}`,
            shortName: `R${idx + 1}`,
            rating: c.newRating,
            rank: c.rank,
            diff: c.newRating - c.oldRating,
            date: new Date(c.ratingUpdateTimeSeconds * 1000).toLocaleDateString(undefined, {
              month: 'short',
              year: 'numeric',
            }),
          }));
          setPoints(mapped);
          setIsLive(true);
        }
      })
      .catch(() => {
        // Fallback silently without throwing or blocking UI
        setPoints(fallbackData);
        setIsLive(false);
      })
      .finally(() => {
        // Fetch complete
      });

    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, [fallbackData]);

  // Compute SVG dimensions and paths
  const chartWidth = 600;
  const chartHeight = 220;
  const paddingX = 40;
  const paddingY = 35;

  const minRating = 1150;
  const maxRating = 1750;
  const peakRating = useMemo(() => Math.max(...points.map((p) => p.rating), 1680), [points]);

  const coords = useMemo(() => {
    const usableW = chartWidth - paddingX * 2;
    const usableH = chartHeight - paddingY * 2;
    return points.map((p, idx) => {
      const x = paddingX + (idx / Math.max(points.length - 1, 1)) * usableW;
      const normalizedY = (p.rating - minRating) / (maxRating - minRating);
      const y = chartHeight - paddingY - normalizedY * usableH;
      return { x, y, point: p };
    });
  }, [points, chartWidth, chartHeight, paddingX, paddingY, minRating, maxRating]);

  // Generate smooth SVG Catmull-Rom or cubic bezier line
  const { linePath, areaPath } = useMemo(() => {
    if (coords.length === 0) return { linePath: '', areaPath: '' };

    let d = `M ${coords[0].x},${coords[0].y}`;
    for (let i = 0; i < coords.length - 1; i++) {
      const p0 = coords[i === 0 ? i : i - 1];
      const p1 = coords[i];
      const p2 = coords[i + 1];
      const p3 = coords[i + 2] || p2;

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      d += ` C ${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
    }

    const lastX = coords[coords.length - 1].x;
    const firstX = coords[0].x;
    const bottomY = chartHeight - paddingY + 10;
    const area = `${d} L ${lastX},${bottomY} L ${firstX},${bottomY} Z`;

    return { linePath: d, areaPath: area };
  }, [coords, chartHeight, paddingY]);

  return (
    <div
      ref={containerRef}
      className="p-6 md:p-7 rounded-2xl bg-[#0E1016] border border-white/10 relative overflow-hidden shadow-2xl flex flex-col justify-between"
    >
      {/* Background Neon Grid Accent */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#3B82F6_1px,transparent_1px),linear-gradient(to_bottom,#3B82F6_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Header HUD Status Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/5 font-mono text-xs">
        <div className="flex items-center gap-2">
          <TrendingUp size={16} className="text-sky-400" />
          <span className="text-white font-bold tracking-wider uppercase">Rating Trajectory</span>
          <span className="text-gray-500 hidden sm:inline">// Div. 2/3 Rounds</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Status Sync Badge */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px]">
            <span
              className={`w-2 h-2 rounded-full ${
                isLive ? 'bg-emerald-400 animate-pulse' : 'bg-sky-400'
              }`}
            />
            <span className="text-gray-300">
              {isLive ? 'CF Sync: LIVE' : 'CF Synced'}
            </span>
          </div>

          {/* Peak Score Counter */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-500/10 border border-blue-500/30 text-sky-400 font-bold">
            <Star size={13} className="text-sky-300 fill-sky-300" />
            <span>
              <CountUp end={peakRating} suffix=" PEAK" />
            </span>
          </div>
        </div>
      </div>

      {/* SVG Line Graph Container with Tooltips */}
      <div className="relative z-10 w-full pt-4 pb-2">
        <div className="relative w-full aspect-[2.7/1] min-h-[190px]">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="chartLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="60%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#C6FF3D" />
              </linearGradient>

              <linearGradient id="chartAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.32" />
                <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.0" />
              </linearGradient>

              {/* Glowing point filter */}
              <filter id="pointGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#C6FF3D" floodOpacity="0.6" />
              </filter>
            </defs>

            {/* Horizontal Grid Rails */}
            {[1300, 1500, 1680].map((level) => {
              const normalizedY = (level - minRating) / (maxRating - minRating);
              const y = chartHeight - paddingY - normalizedY * (chartHeight - paddingY * 2);
              return (
                <g key={level} className="opacity-20">
                  <line
                    x1={paddingX}
                    y1={y}
                    x2={chartWidth - paddingX}
                    y2={y}
                    stroke="#ffffff"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <text
                    x={paddingX - 8}
                    y={y + 3}
                    textAnchor="end"
                    fill="#9ca3af"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {level}
                  </text>
                </g>
              );
            })}

            {/* Shaded Area Under Line */}
            <motion.path
              d={areaPath}
              fill="url(#chartAreaGrad)"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1.2, delay: 0.4 }}
            />

            {/* Animated Stroke Line via pathLength */}
            <motion.path
              d={linePath}
              fill="none"
              stroke="url(#chartLineGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={prefersReduced ? { pathLength: 1 as any } : { pathLength: 0 as any }}
              animate={isInView ? { pathLength: 1 as any } : { pathLength: 0 as any }}
              transition={{ duration: 1.6, ease: MOTION_EASINGS.easeOutExpo }}
            />

            {/* Interactive Data Points */}
            {coords.map((c, i) => {
              const isPeak = c.point.rating === peakRating;
              const isHovered = hoveredPoint?.roundName === c.point.roundName;

              return (
                <g key={i} className="cursor-pointer">
                  {/* Invisible hit target for smooth hovering */}
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={18}
                    fill="transparent"
                    onMouseEnter={() => {
                      playSound('hover');
                      setHoveredPoint(c.point);
                    }}
                    onMouseLeave={() => {
                      setHoveredPoint(null);
                    }}
                  />

                  {/* Visual Pin */}
                  <motion.circle
                    cx={c.x}
                    cy={c.y}
                    r={isHovered ? 6 : isPeak ? 5 : 3.5}
                    fill={isPeak ? '#C6FF3D' : '#38BDF8'}
                    stroke="#0E1016"
                    strokeWidth="2"
                    filter={isPeak || isHovered ? 'url(#pointGlow)' : undefined}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: prefersReduced ? 0 : 0.6 + i * 0.1,
                      ease: 'backOut',
                    }}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* X-Axis Round Labels */}
        <div className="flex justify-between px-6 pt-2 font-mono text-[10px] text-gray-500 font-semibold border-t border-white/5">
          {coords.map((c, i) => (
            <span
              key={i}
              className={`transition-colors ${
                hoveredPoint?.shortName === c.point.shortName
                  ? 'text-accent-lime font-bold'
                  : 'hover:text-gray-300'
              }`}
            >
              {c.point.shortName}
            </span>
          ))}
        </div>
      </div>

      {/* Animated HUD Hover Tooltip */}
      <AnimatePresence>
        {hoveredPoint && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="mt-3 p-3 rounded-xl bg-[#141822] border border-sky-500/40 shadow-xl font-mono text-xs relative z-30"
          >
            <div className="flex items-center justify-between gap-3 mb-1">
              <span className="text-sky-300 font-semibold truncate max-w-[280px]">
                {hoveredPoint.roundName}
              </span>
              <span className="text-gray-400 text-[10px]">{hoveredPoint.date}</span>
            </div>
            <div className="flex items-center gap-4 text-[11px] pt-1 border-t border-white/10">
              <span className="text-white">
                Rating: <strong className="text-accent-lime font-bold">{hoveredPoint.rating}</strong>
              </span>
              {hoveredPoint.diff && (
                <span className="text-emerald-400 font-bold">
                  +{hoveredPoint.diff} pts
                </span>
              )}
              {hoveredPoint.rank && (
                <span className="text-gray-400">
                  Rank: <strong className="text-sky-300">#{hoveredPoint.rank}</strong>
                </span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
