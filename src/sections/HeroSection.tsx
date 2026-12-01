import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, FileText, ArrowRight, Activity, Terminal, Sparkles, Linkedin, Github, Trophy, Code2, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useChatStore } from '../stores/useChatStore';

import { PORTFOLIO_DATA } from '../data/content';
import { Button } from '../components/ui/Button';
import { MagneticButton } from '../components/ui/MagneticButton';
import { SilverCrowParticleFlock } from '../components/hero/SilverCrowParticleFlock';
import { HeroBackdropSlideshow } from '../components/hero/HeroBackdropSlideshow';
import { playSound } from '../lib/utils';
import { useReducedMotion, MOTION_EASINGS } from '../lib/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [crowFormed, setCrowFormed] = useState(false);
  const [typewriterIndex, setTypewriterIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  // Typewriter rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setTypewriterIndex((prev) => (prev + 1) % PORTFOLIO_DATA.personal.typewriterLines.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  // GSAP ScrollTrigger scrub: drives the crow flock dissolution on scroll
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.4,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  // Fallback timer if reduced-motion is requested
  useEffect(() => {
    if (prefersReduced) {
      setCrowFormed(true);
    }
  }, [prefersReduced]);

  const scrollToWork = () => {
    playSound('click');
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCrowFormed = React.useCallback(() => {
    setCrowFormed(true);
  }, []);

  const headlineLines = [
    'I build fast systems',
    'and think in algorithms.',
  ];

  const socialBubbles = [
    {
      label: 'LinkedIn',
      href: PORTFOLIO_DATA.socials.linkedin,
      icon: Linkedin,
      accentClass: 'text-blue-400 group-hover:text-blue-300',
      ringClass: 'hover:border-blue-400/60 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]',
      external: true,
    },
    {
      label: 'GitHub',
      href: PORTFOLIO_DATA.socials.github,
      icon: Github,
      accentClass: 'text-gray-200 group-hover:text-white',
      ringClass: 'hover:border-white/45 hover:shadow-[0_0_20px_rgba(255,255,255,0.18)]',
      external: true,
    },
    {
      label: 'Codeforces',
      href: PORTFOLIO_DATA.socials.codeforces,
      icon: Trophy,
      accentClass: 'text-sky-400 group-hover:text-sky-300',
      ringClass: 'hover:border-sky-400/60 hover:shadow-[0_0_20px_rgba(56,189,248,0.28)]',
      external: true,
    },
    {
      label: 'LeetCode',
      href: PORTFOLIO_DATA.socials.leetcode,
      icon: Code2,
      accentClass: 'text-amber-400 group-hover:text-amber-300',
      ringClass: 'hover:border-amber-400/60 hover:shadow-[0_0_20px_rgba(251,191,36,0.28)]',
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${PORTFOLIO_DATA.personal.email}`,
      icon: Mail,
      accentClass: 'text-emerald-400 dark:text-accent-lime',
      ringClass: 'hover:border-accent-lime/60 hover:shadow-[0_0_20px_rgba(204,255,0,0.25)]',
      external: false,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[96vh] flex flex-col justify-center px-4 md:px-8 pt-24 pb-16 overflow-hidden bg-base"
    >
      {/* Subtle Monochrome Ken Burns Project Crossfade Backdrop */}
      <HeroBackdropSlideshow />

      {/* Dynamic Particle Assembly & Crow Swarm Dissolution Canvas */}
      <SilverCrowParticleFlock
        scrollProgress={scrollProgress}
        onFormed={handleCrowFormed}
      />

      {/* Foreground Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto w-full pt-4">
        {/* Live Status Chip - Ultra-sheer semi-transparent boundary */}
        <AnimatePresence>
          {crowFormed && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: MOTION_EASINGS.easeOutExpo }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/15 dark:bg-[#0E1016]/15 border border-slate-700/30 dark:border-white/10 mb-6 backdrop-blur-[2px] shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 dark:bg-accent-lime opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-accent-lime" />
              </span>
              <span className="font-mono text-xs text-slate-300 dark:text-gray-300">
                Currently:{' '}
                <span className="text-white font-semibold">
                  {PORTFOLIO_DATA.personal.status}
                </span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Eyebrow Label - Ultra-sheer semi-transparent boundary */}
        <AnimatePresence>
          {crowFormed && (
            <div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: MOTION_EASINGS.easeOutExpo }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/15 dark:bg-[#0E1016]/15 border border-emerald-500/25 dark:border-accent-lime/25 backdrop-blur-[2px] shadow-sm font-mono text-xs tracking-widest text-emerald-400 dark:text-accent-lime uppercase mb-4 font-semibold"
              >
                <Terminal size={14} className="text-emerald-400 dark:text-accent-lime" />
                <span>{PORTFOLIO_DATA.personal.roleEyebrow}</span>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Headline - Ultra-sheer semi-transparent boundary */}
        <div className="block mb-5 max-w-4xl">
          <div className="inline-block px-4 py-3 sm:px-6 sm:py-4 rounded-2xl bg-slate-900/15 dark:bg-[#0E1016]/15 border border-slate-700/30 dark:border-white/10 backdrop-blur-[2px] shadow-sm">
            <div className="font-display font-bold tracking-tight text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.12] text-white">
              {headlineLines.map((_, idx) => (
                <div key={idx} className="overflow-hidden">
                  <motion.div
                    initial={{ y: '115%', opacity: 0 }}
                    animate={crowFormed ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 }}
                    transition={{
                      duration: 0.85,
                      delay: prefersReduced ? 0 : 0.12 + idx * 0.09, // 90ms stagger
                      ease: MOTION_EASINGS.easeOutExpo,
                    }}
                  >
                    {idx === 0 ? (
                      <>
                        I build <span className="gradient-silver-blue">fast systems</span>
                      </>
                    ) : (
                      <>
                        and think in{' '}
                        <span className="text-white hover:text-emerald-400 dark:hover:text-accent-lime transition-colors">
                          algorithms.
                        </span>
                      </>
                    )}
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subline - Ultra-sheer semi-transparent boundary */}
        <AnimatePresence>
          {crowFormed && (
            <div className="mb-5 max-w-2xl w-fit">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32, ease: MOTION_EASINGS.easeOutExpo }}
                className="inline-block px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-slate-900/15 dark:bg-[#0E1016]/15 border border-slate-700/30 dark:border-white/10 backdrop-blur-[2px] shadow-sm"
              >
                <p className="text-sm sm:text-base md:text-lg text-slate-200 dark:text-gray-200 font-light leading-relaxed">
                  {PORTFOLIO_DATA.personal.subline}
                </p>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Rotating Typewriter Line - Ultra-sheer semi-transparent boundary */}
        <AnimatePresence>
          {crowFormed && (
            <div className="mb-8">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.4, ease: MOTION_EASINGS.easeOutExpo }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/15 dark:bg-[#0E1016]/15 border border-slate-700/30 dark:border-white/10 backdrop-blur-[2px] shadow-sm font-mono text-xs md:text-sm text-slate-300 dark:text-gray-300"
              >
                <Activity size={15} className="text-sky-400 shrink-0" />
                <span className="text-slate-500">//</span>
                <span className="text-slate-200 dark:text-gray-200 font-medium transition-all duration-300">
                  {PORTFOLIO_DATA.personal.typewriterLines[typewriterIndex]}
                </span>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* CTAs with Magnetic Buttons */}
        <AnimatePresence>
          {crowFormed && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48, ease: MOTION_EASINGS.easeOutExpo }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton strength={0.3}>
                <Button
                  size="lg"
                  variant="primary"
                  onClick={scrollToWork}
                  icon={<ArrowRight size={16} />}
                >
                  View My Work
                </Button>
              </MagneticButton>

              <MagneticButton strength={0.25}>
                <a
                  href={PORTFOLIO_DATA.personal.resumeUrl}
                  download="Abhishek_Pandey_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" variant="ghost" icon={<FileText size={16} />}>
                    Download Résumé
                  </Button>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.25}>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => {
                    playSound('switch');
                    useChatStore.getState().openChat();
                  }}
                  icon={<Sparkles size={16} className="text-accent-lime" />}
                >
                  Chat with Résumé
                </Button>
              </MagneticButton>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Social Bubbles (Direct Links on Homescreen) */}
        <AnimatePresence>
          {crowFormed && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.56, ease: MOTION_EASINGS.easeOutExpo }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              {socialBubbles.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    onClick={() => playSound('click')}
                    aria-label={item.label}
                    title={item.label}
                    className={`group relative flex items-center justify-center w-10 h-10 rounded-full bg-slate-900/25 dark:bg-[#0E1016]/35 border border-slate-700/40 dark:border-white/15 backdrop-blur-[3px] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95 cursor-pointer ${item.ringClass}`}
                  >
                    <Icon size={17} className={`transition-colors duration-200 ${item.accentClass}`} />
                    <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-[#0E1016]/95 border border-white/15 font-mono text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 shadow-lg">
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Scroll Down Cue */}
      <div className="relative z-10 max-w-5xl mx-auto w-full mt-14 pt-6 flex items-center justify-between border-t border-slate-700/50 dark:border-white/10 text-slate-400 dark:text-gray-500 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-accent-lime" />
          <span>LATENCY: 0.12ms</span>
          <span className="hidden sm:inline text-slate-500 dark:text-gray-600">|</span>
          <span className="hidden sm:inline">IIIT VADODARA '28</span>
        </div>

        <button
          onClick={scrollToWork}
          className="flex items-center gap-1.5 text-slate-300 dark:text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={14} className="animate-bounce" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
