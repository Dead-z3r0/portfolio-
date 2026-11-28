import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Volume2, VolumeX, Film } from 'lucide-react';
import { MOTION_EASINGS } from '../../lib/motion';
import { playSound } from '../../lib/utils';

export const WalkthroughModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(24);

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  // Simulated 60s playback progress
  useEffect(() => {
    if (!isOpen || !isPlaying) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 600); // 100 ticks = 60s
    return () => clearInterval(interval);
  }, [isOpen, isPlaying]);

  const chapters = [
    { time: '00:00', title: 'CAS State Architecture' },
    { time: '00:18', title: '10k Parallel Benchmark' },
    { time: '00:36', title: 'Nanosecond Rate Limiter' },
    { time: '00:50', title: 'WebGPU On-Device AI' },
  ];

  return (
    <div className="w-full my-16">
      {/* Thumbnail Trigger Card */}
      <motion.div
        layoutId="walkthrough-modal-container"
        onClick={() => {
          playSound('click');
          setIsOpen(true);
        }}
        className="group relative rounded-3xl p-8 sm:p-10 border border-white/10 bg-[#0E1016] hover:border-white/25 transition-all duration-300 cursor-pointer overflow-hidden shadow-2xl select-none"
        data-cursor="WATCH"
      >
        {/* Subtle Cyber Grid & Ambient Gradient */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#38bdf8_1px,transparent_1px),linear-gradient(to_bottom,#38bdf8_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-sky-500/5 via-accent-lime/5 to-transparent pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
          {/* Left Text */}
          <div className="md:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-lime/10 border border-accent-lime/20 text-accent-lime font-mono text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-accent-lime animate-ping" />
              <span>WATCH THE WALKTHROUGH</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
              60-Second System Architecture & Benchmark Tour
            </h3>

            <p className="text-sm text-gray-400 font-light leading-relaxed">
              A high-density technical walkthrough demonstrating the atomic CAS inventory engine under 10k parallel requests, nanosecond token-bucket throttling, and on-device WebGPU PII redaction.
            </p>

            <div className="flex items-center gap-4 text-xs font-mono text-gray-500 pt-2">
              <span className="flex items-center gap-1.5 text-gray-300">
                <Film size={14} className="text-accent-lime" />
                01:00 Tour
              </span>
              <span>·</span>
              <span>1080P 60FPS</span>
              <span>·</span>
              <span>Full-Screen Shared Element</span>
            </div>
          </div>

          {/* Right Video Thumbnail with Pulsing Play Button */}
          <div className="md:col-span-5 aspect-[16/10] rounded-2xl bg-[#141822] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-white/25 transition-colors shadow-inner">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />

            {/* Background Blueprint Visual */}
            <div className="w-full h-full p-4 font-mono text-[9px] text-gray-600 flex flex-col justify-between opacity-50">
              <div className="flex justify-between">
                <span>RECORDING://DEMO_RUN_4K</span>
                <span>REC ● 60FPS</span>
              </div>
              <div className="space-y-1">
                <div>&gt; INITIATING CAS ALLOCATION BENCHMARK...</div>
                <div>&gt; THREADS: 10,000 CONCURRENT WORKERS</div>
                <div>&gt; 0 OVER-ALLOCATIONS DETECTED</div>
              </div>
              <div className="text-accent-lime font-bold">SHA-256 AUDIT: VALID</div>
            </div>

            {/* Glowing Play Button */}
            <div className="relative z-20 flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full bg-accent-lime text-black flex items-center justify-center shadow-[0_0_28px_rgba(198,255,61,0.5)] group-hover:scale-110 transition-transform duration-300">
                <Play size={22} className="ml-1 fill-black" />
              </div>
              <span className="font-mono text-[10px] text-white tracking-widest uppercase font-bold drop-shadow">
                Click to Expand
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Full-Screen Shared-Element Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-2xl">
            <motion.div
              layoutId="walkthrough-modal-container"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.45, ease: MOTION_EASINGS.easeOutExpo }}
              className="relative w-full max-w-5xl rounded-3xl bg-[#0E1016] border border-white/20 shadow-2xl overflow-hidden flex flex-col justify-between"
              style={{ maxHeight: '90vh' }}
            >
              {/* Top HUD Header Bar */}
              <div className="flex items-center justify-between p-5 border-b border-white/10 font-mono text-xs text-gray-400 bg-white/[0.02]">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-accent-lime animate-pulse" />
                  <span className="text-white font-bold tracking-wider">
                    SYSTEM DEMO // ARCHITECTURE TOUR
                  </span>
                  <span className="text-gray-600 hidden sm:inline">| 60-SECOND COMPREHENSIVE RUNTHROUGH</span>
                </div>

                <button
                  onClick={() => {
                    playSound('click');
                    setIsOpen(false);
                  }}
                  className="p-1.5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Video Player Display Container */}
              <div className="relative aspect-[16/9] w-full bg-[#05070A] flex flex-col justify-between p-6 overflow-hidden">
                {/* Cyber Scanline Overlay */}
                <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" />

                {/* Video Playback HUD Telemetry Simulator */}
                <div className="flex justify-between font-mono text-xs text-gray-500 relative z-10">
                  <span className="text-accent-lime font-bold">RUNTIME: 00:{progress < 10 ? `0${progress}` : progress} / 01:00</span>
                  <span className="text-sky-400">FPS: 60 LOCKED · MEMORY: 42MB</span>
                </div>

                {/* Center Content Demonstration */}
                <div className="my-auto max-w-2xl mx-auto w-full text-center space-y-4 relative z-10 font-mono">
                  <div className="inline-block p-4 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
                    {progress < 25 ? (
                      <div className="space-y-2 text-left">
                        <div className="text-sky-400 font-bold text-sm">// SECTION 01: ATOMIC CAS WAL ENGINE</div>
                        <p className="text-xs text-gray-300 font-light leading-relaxed">
                          Executing parallel non-blocking write commits. SQLite Write-Ahead Logging persisting state without table-level mutex bottlenecks.
                        </p>
                      </div>
                    ) : progress < 55 ? (
                      <div className="space-y-2 text-left">
                        <div className="text-accent-lime font-bold text-sm">// SECTION 02: 10,000 CONCURRENT ALLOCATIONS</div>
                        <p className="text-xs text-gray-300 font-light leading-relaxed">
                          25ms arrival normalization window defeating institutional HNI co-located latency advantage. 0.00% double-spend.
                        </p>
                      </div>
                    ) : progress < 80 ? (
                      <div className="space-y-2 text-left">
                        <div className="text-purple-400 font-bold text-sm">// SECTION 03: ON-DEVICE WEBGPU NER REDACTION</div>
                        <p className="text-xs text-gray-300 font-light leading-relaxed">
                          100% offline Hugging Face BERT inference running directly on client GPU compute shaders. 0 Bytes outbound transit.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2 text-left">
                        <div className="text-emerald-400 font-bold text-sm">// SECTION 04: SHA-256 CRYPTOGRAPHIC AUDIT</div>
                        <p className="text-xs text-gray-300 font-light leading-relaxed">
                          Each allocation atomically hashed and linked into an immutable tamper-evident Merkle ledger.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Video Controls */}
                <div className="relative z-10 space-y-3 font-mono">
                  {/* Scrub Bar */}
                  <div
                    className="w-full h-2 bg-white/10 rounded-full overflow-hidden cursor-pointer"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const clickX = e.clientX - rect.left;
                      const newProgress = Math.round((clickX / rect.width) * 100);
                      setProgress(newProgress);
                    }}
                  >
                    <div
                      className="h-full bg-gradient-to-r from-sky-400 via-emerald-400 to-accent-lime rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  {/* Playback Controls & Chapter Select */}
                  <div className="flex items-center justify-between text-xs text-gray-400 pt-1">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white"
                      >
                        <Play size={14} className={isPlaying ? 'fill-white' : ''} />
                      </button>

                      <button
                        onClick={() => setIsMuted(!isMuted)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white"
                      >
                        {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                      </button>
                    </div>

                    {/* Chapters */}
                    <div className="hidden sm:flex items-center gap-3 text-[11px]">
                      {chapters.map((ch, idx) => (
                        <button
                          key={ch.time}
                          onClick={() => setProgress(idx * 25 + 5)}
                          className="hover:text-white transition-colors"
                        >
                          <span className="text-accent-lime">{ch.time}</span> {ch.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
