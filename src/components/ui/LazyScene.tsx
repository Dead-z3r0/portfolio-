import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { isLowEndDevice, useReducedMotion } from '../../lib/motion';

interface LazySceneProps {
  children?: React.ReactNode;
  fallback?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  camera?: any;
  gl?: any;
}

/**
 * LazyScene:
 * 1. Mounts Three.js canvas only when near viewport (using IntersectionObserver)
 * 2. Pauses rendering loop when off-screen (frameloop: "always" vs "never")
 * 3. Shows static fallback on low-end devices (navigator.hardwareConcurrency <= 4 or reduced motion)
 * 4. Caps devicePixelRatio at 2 to preserve GPU battery and maintain 60-120 FPS
 */
export const LazyScene: React.FC<LazySceneProps> = ({
  children,
  fallback,
  className = '',
  style,
  camera = { position: [0, 0, 5], fov: 60 },
  gl,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [hasEnteredOnce, setHasEnteredOnce] = useState(false);
  const [isLowSpec, setIsLowSpec] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setIsLowSpec(isLowEndDevice());
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || isLowSpec || prefersReduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasEnteredOnce(true);
        }
      },
      {
        rootMargin: '150px',
        threshold: 0.01,
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [isLowSpec, prefersReduced]);

  // Static Fallback for low-concurrency devices or user preference
  const renderFallback = () => {
    if (fallback) return fallback;
    return (
      <div className="w-full h-full flex items-center justify-center bg-transparent pointer-events-none">
        <div className="w-full h-full bg-gradient-to-tr from-sky-500/5 via-indigo-500/5 to-transparent blur-3xl opacity-60" />
      </div>
    );
  };

  if (isLowSpec || prefersReduced) {
    return (
      <div ref={containerRef} className={`relative overflow-hidden ${className}`} style={style}>
        {renderFallback()}
      </div>
    );
  }

  // Device Pixel Ratio capped at 2 to optimize mobile performance and GPU fillrate
  const dpr: [number, number] = [1, Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2)];

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`} style={style}>
      {hasEnteredOnce ? (
        <Canvas
          dpr={dpr}
          camera={camera}
          frameloop={isInView ? 'always' : 'never'}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            alpha: true,
            ...gl,
          }}
          className="w-full h-full"
        >
          <Suspense fallback={null}>
            {children}
          </Suspense>
        </Canvas>
      ) : (
        renderFallback()
      )}
    </div>
  );
};
