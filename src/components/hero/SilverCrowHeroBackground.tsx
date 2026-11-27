import React, { useRef, useState, useEffect } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';
import { Sparkles, Eye } from 'lucide-react';
import { useReducedMotion } from '../../lib/motion';

interface SilverCrowHeroBackgroundProps {
  scrollProgress?: number;
  activeImage?: 'mecha' | 'avatar';
  onToggleImage?: (mode: 'mecha' | 'avatar') => void;
}

export const SilverCrowHeroBackground: React.FC<SilverCrowHeroBackgroundProps> = ({
  scrollProgress = 0,
  activeImage = 'mecha',
  onToggleImage,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentImage, setCurrentImage] = useState<'mecha' | 'avatar'>(activeImage);
  const prefersReduced = useReducedMotion();

  // Mouse tilt physics for 3D holographic depth
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120, mass: 0.2 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const translateX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const translateY = useTransform(smoothY, [-0.5, 0.5], [-15, 15]);

  useEffect(() => {
    if (prefersReduced) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, prefersReduced]);

  const toggleImage = () => {
    const next = currentImage === 'mecha' ? 'avatar' : 'mecha';
    setCurrentImage(next);
    onToggleImage?.(next);
  };

  const imageSrc =
    currentImage === 'mecha'
      ? '/silvercrow-hero.jpg'
      : '/silvercrow-avatar.jpg';

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0"
      style={{ perspective: 1200 }}
    >
      {/* 3D Tilting Image Canvas with Vignette Mask */}
      <motion.div
        className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-auto"
        style={{
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : rotateY,
          x: prefersReduced ? 0 : translateX,
          y: prefersReduced ? 0 : translateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="relative w-full h-full max-w-6xl max-h-[90vh] mx-auto flex items-center justify-center">
          {/* Main SilverCrow Artwork */}
          <img
            src={imageSrc}
            alt={currentImage === 'mecha' ? 'SilverCrow Cybernetic Insignia' : 'Silver Crow Duel Avatar'}
            className="w-full h-full object-contain md:object-cover object-center transition-all duration-700 select-none opacity-85 dark:opacity-75 filter contrast-[1.08] saturate-[1.12]"
            style={{
              transform: `translateY(${scrollProgress * 60}px)`,
            }}
          />

          {/* Vignette gradients to seamlessly blend edges into base dark/light theme */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080B] via-transparent to-[#07080B]/80 dark:from-[#07080B] dark:via-transparent dark:to-[#07080B]/80 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07080B] via-transparent to-[#07080B] pointer-events-none opacity-90" />
          <div className="absolute inset-0 bg-radial-vignette pointer-events-none opacity-60" />

          {/* Subtle Cyber Grid Matrix scanlines */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.06] bg-[linear-gradient(to_right,#38bdf8_1px,transparent_1px),linear-gradient(to_bottom,#38bdf8_1px,transparent_1px)] bg-[size:40px_40px]"
          />
        </div>
      </motion.div>

      {/* Interactive Switcher Pill: lets the user toggle between the 2 uploaded artworks */}
      <div className="absolute top-28 right-6 md:right-12 z-20 pointer-events-auto">
        <button
          onClick={toggleImage}
          className="group flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 dark:bg-black/60 border border-slate-700/60 dark:border-white/10 hover:border-emerald-500/50 dark:hover:border-accent-lime/50 text-[11px] font-mono text-slate-300 dark:text-gray-300 backdrop-blur-md transition-all shadow-md hover:shadow-lg cursor-pointer"
          title="Switch SilverCrow Artwork"
        >
          <Sparkles size={12} className="text-emerald-600 dark:text-accent-lime group-hover:rotate-12 transition-transform" />
          <span>AVATAR: <strong className="text-white uppercase font-bold">{currentImage === 'mecha' ? 'Mecha Crow' : 'Accel World'}</strong></span>
          <Eye size={12} className="text-slate-400 group-hover:text-white transition-colors ml-1" />
        </button>
      </div>
    </div>
  );
};

export default SilverCrowHeroBackground;
