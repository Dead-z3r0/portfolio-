import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCursorStore } from '../../stores/useCursorStore';
import { CrowLogo } from './CrowLogo';

export const CustomCursor: React.FC = () => {
  const { cursorType, cursorText } = useCursorStore();
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth lagging spring for outer ring
  const springX = useSpring(mouseX, { damping: 25, stiffness: 250 });
  const springY = useSpring(mouseY, { damping: 25, stiffness: 250 });

  useEffect(() => {
    // Detect touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Center sharp dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          x: mouseX,
          y: mouseY,
        }}
      >
        <div
          className={`transition-all duration-150 rounded-full ${
            cursorType === 'hover'
              ? 'w-2 h-2 bg-accent-lime'
              : cursorType === 'view' || cursorType === 'crow'
              ? 'w-0 h-0 opacity-0'
              : 'w-1.5 h-1.5 bg-sky-400'
          }`}
        />
      </motion.div>

      {/* Lagging ring / Morphed surface */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        style={{
          x: springX,
          y: springY,
        }}
      >
        {cursorType === 'crow' ? (
          <div className="w-10 h-10 p-1">
            <CrowLogo size={36} glow={false} />
          </div>
        ) : cursorType === 'view' ? (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 rounded-full bg-accent-lime text-black font-mono font-bold text-[11px] tracking-wider flex items-center justify-center shadow-lg shadow-accent-lime/20"
          >
            {cursorText || 'EXPLORE'}
          </motion.div>
        ) : cursorType === 'magnify' ? (
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            className="w-12 h-12 rounded-full border border-sky-400/80 bg-sky-500/10 backdrop-blur-[1px]"
          />
        ) : cursorType === 'hover' ? (
          <div className="w-9 h-9 rounded-full border border-accent-lime/50 bg-accent-lime/5 transition-all duration-200" />
        ) : (
          <div className="w-6 h-6 rounded-full border border-white/20 transition-all duration-200" />
        )}
      </motion.div>
    </>
  );
};
