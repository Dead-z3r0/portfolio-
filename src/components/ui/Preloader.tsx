import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CrowLogo } from './CrowLogo';
import { playSound } from '../../lib/utils';

interface PreloaderProps {
  onComplete?: () => void;
}

const BOOT_LINES = [
  'initializing abhishek.dev kernel v2.6.0 ...',
  'mounting modules: [concurrency_cas, webgpu_worker, zero_trust] ...',
  'verifying sha-256 cryptographic audit chain ... ok',
  'connecting to silvercrow nodes: [codeforces, leetcode, eolymp] ...',
  '✔ ready: signal in the system acquired',
];

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [isDone, setIsDone] = useState<boolean>(() => {
    try {
      if (typeof window !== 'undefined') {
        return sessionStorage.getItem('seen_preloader') === 'true';
      }
    } catch {
      // ignore
    }
    return false;
  });

  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isDone) {
      if (onComplete) onComplete();
      return;
    }

    const lineInterval = setInterval(() => {
      setCurrentLineIndex((prev) => {
        if (prev < BOOT_LINES.length - 1) {
          playSound('key');
          return prev + 1;
        }
        return prev;
      });
    }, 320);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(lineInterval);
          setIsDone(true);
          playSound('success');
          try {
            sessionStorage.setItem('seen_preloader', 'true');
          } catch {
            // ignore
          }
          if (onComplete) onComplete();
          return 100;
        }
        return prev + 5;
      });
    }, 55);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        skip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(lineInterval);
      clearInterval(progressInterval);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDone, onComplete]);

  const skip = () => {
    try {
      sessionStorage.setItem('seen_preloader', 'true');
    } catch {
      // ignore
    }
    setIsDone(true);
    if (onComplete) onComplete();
  };

  if (isDone) return null;

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="fixed inset-0 z-[10000] bg-[#07080B] flex flex-col items-center justify-center p-6 text-white font-mono select-none"
        >
          {/* Central Logo */}
          <div className="mb-8">
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                filter: [
                  'drop-shadow(0 0 10px rgba(56,189,248,0.3))',
                  'drop-shadow(0 0 25px rgba(198,255,61,0.5))',
                  'drop-shadow(0 0 10px rgba(56,189,248,0.3))',
                ],
              }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <CrowLogo size={64} />
            </motion.div>
          </div>

          {/* Terminal Console Box */}
          <div className="w-full max-w-lg bg-[#0E1016] border border-white/10 rounded-xl p-5 shadow-2xl relative overflow-hidden">
            {/* Terminal Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-xs text-gray-500">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-gray-400">boot://abhishek-pandey-sys</span>
              </div>
              <span className="text-[10px] text-accent-lime font-bold">BOOT_SEQ_01</span>
            </div>

            {/* Lines feed */}
            <div className="space-y-1.5 min-h-[110px] text-xs">
              {BOOT_LINES.slice(0, currentLineIndex + 1).map((line, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="text-accent-lime select-none">&gt;</span>
                  <span
                    className={
                      idx === currentLineIndex
                        ? 'text-white font-semibold'
                        : 'text-gray-400'
                    }
                  >
                    {line}
                  </span>
                </div>
              ))}
            </div>

            {/* Progress bar */}
            <div className="mt-4 pt-3 border-t border-white/5">
              <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1.5">
                <span>SYSTEM_CALIBRATION</span>
                <span className="text-accent-lime font-bold">{progress}%</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-accent-lime transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Skip prompt */}
          <button
            onClick={skip}
            className="mt-6 text-xs text-gray-500 hover:text-white transition-colors flex items-center gap-2 cursor-pointer font-mono"
          >
            <span>PRESS</span>
            <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px] text-gray-300">
              ESC
            </kbd>
            <span>OR CLICK TO SKIP</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
