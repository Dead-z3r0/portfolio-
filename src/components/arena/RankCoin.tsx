import React, { useRef, useState } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';
import { ArrowUpRight, Award } from 'lucide-react';
import { useReducedMotion } from '../../lib/motion';
import { playSound } from '../../lib/utils';

export interface RankCoinData {
  platform: string;
  handle: string;
  rank: string;
  tierSubtitle: string;
  color: string;
  ratingValue: number;
  ratingDisplay: string;
  percentile: string;
  badgeUrl: string;
  glowColor: string;
  accolade: string;
}

interface RankCoinProps {
  data: RankCoinData;
  index: number;
}

export const RankCoin: React.FC<RankCoinProps> = ({ data, index }) => {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReduced = useReducedMotion();

  // Mouse tilt tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 150, mass: 0.2 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [16, -16]);
  const shineX = useTransform(smoothX, [-0.5, 0.5], ['-100%', '200%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    playSound('hover');
  };

  return (
    <div style={{ perspective: 1000 }} className="w-full">
      <motion.a
        ref={cardRef}
        href={data.badgeUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playSound('click')}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="group relative block rounded-2xl p-6 transition-all duration-300 border bg-[#0E1016] overflow-hidden cursor-pointer select-none"
        data-cursor="CLICK"
      >
        {/* Dynamic Rank Glow Edge */}
        <div
          className="absolute inset-0 opacity-20 group-hover:opacity-45 transition-opacity duration-500 rounded-2xl pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${data.glowColor}, transparent 70%)`,
          }}
        />

        {/* 3D Coin Rim & Bevel Border */}
        <div
          className="absolute inset-0 rounded-2xl border transition-colors duration-300 pointer-events-none"
          style={{
            borderColor: isHovered ? data.color : 'rgba(255, 255, 255, 0.1)',
            boxShadow: isHovered
              ? `0 12px 30px -10px ${data.glowColor}, inset 0 0 15px ${data.glowColor}`
              : 'none',
          }}
        />

        {/* Holographic Shine Sweep Effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `linear-gradient(115deg, transparent 25%, rgba(255,255,255,0.18) 48%, rgba(255,255,255,0.3) 50%, transparent 65%)`,
            transform: prefersReduced ? 'none' : `translateX(${shineX})`,
          }}
        />

        {/* 3D Floating Coin / Shield Emblem */}
        <div className="relative z-10 flex items-center justify-between mb-5">
          {/* Animated 3D Coin Badge */}
          <motion.div
            animate={
              prefersReduced
                ? {}
                : {
                    rotateY: [0, 8, -8, 0],
                    y: [0, -3, 0],
                  }
            }
            transition={{
              duration: 5 + index * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-14 h-14 rounded-full flex items-center justify-center relative shadow-lg"
            style={{
              background: `radial-gradient(circle at 35% 35%, #FFFFFF 0%, ${data.color} 55%, #05070A 100%)`,
              border: `2px solid ${data.color}`,
              boxShadow: `0 0 16px ${data.glowColor}`,
            }}
          >
            {/* Coin Inner Bevel Ring */}
            <div className="absolute inset-1 rounded-full border border-white/40 flex items-center justify-center">
              <Award size={22} className="text-white drop-shadow-md" />
            </div>
          </motion.div>

          {/* Platform Tag & Link Arrow */}
          <div className="text-right">
            <span className="font-mono text-xs uppercase tracking-wider text-gray-400 group-hover:text-white transition-colors flex items-center justify-end gap-1 font-semibold">
              <span>{data.platform}</span>
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                style={{ color: data.color }}
              />
            </span>
            <span className="font-mono text-[10px] text-gray-500">@{data.handle}</span>
          </div>
        </div>

        {/* Rank Title & Tier Highlight */}
        <div className="relative z-10 mb-4">
          <div
            className="text-2xl font-display font-bold tracking-tight mb-1 flex items-center gap-2"
            style={{ color: data.color }}
          >
            <span>{data.rank}</span>
          </div>
          <p className="font-mono text-xs text-gray-400 font-medium">
            {data.tierSubtitle}
          </p>
        </div>

        {/* Rating & Metric Footer HUD Bar */}
        <div className="relative z-10 pt-3 border-t border-white/5 flex items-center justify-between font-mono text-xs">
          <span className="text-gray-400 flex items-center gap-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: data.color }}
            />
            {data.percentile}
          </span>
          <span
            className="font-bold px-2 py-0.5 rounded bg-white/[0.04] border border-white/10"
            style={{ color: data.color }}
          >
            {data.ratingDisplay}
          </span>
        </div>
      </motion.a>
    </div>
  );
};
