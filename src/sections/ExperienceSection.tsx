import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Filter } from 'lucide-react';
import { PORTFOLIO_DATA, ExperienceItem } from '../data/content';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Chip } from '../components/ui/Chip';
import { DateRollLabel } from '../components/experience/DateRollLabel';
import { LiveCounter } from '../components/experience/LiveCounter';
import { useReducedMotion, MOTION_EASINGS } from '../lib/motion';
import { playSound } from '../lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type FilterCategory = 'All' | 'Engineering' | 'AI' | 'Mentoring';

export const ExperienceSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const prefersReduced = useReducedMotion();

  // Filter experience items
  const filteredExperience = useMemo(() => {
    return PORTFOLIO_DATA.experience.filter((item: ExperienceItem) => {
      if (filter === 'All') return true;
      if (filter === 'Mentoring') {
        return item.category === 'Education & Mentoring';
      }
      return item.category === filter;
    });
  }, [filter]);

  // Format dates for large mono date label
  const formattedDates = useMemo(() => {
    return filteredExperience.map((item) => {
      const p = item.period.toUpperCase();
      if (p.includes('OCTOBER 2026 – PRESENT')) return 'OCT 2026 — PRESENT';
      if (p.includes('JUNE 2026 – AUGUST 2026')) return 'JUN 2026 — AUG 2026';
      if (p.includes('MAY 2026 – JUNE 2026')) return 'MAY 2026 — JUN 2026';
      if (p.includes('APRIL 2026 – MAY 2026')) return 'APR 2026 — MAY 2026';
      if (p.includes('MARCH 2026 – MAY 2026')) return 'MAR 2026 — MAY 2026';
      return p.replace(' – ', ' — ');
    });
  }, [filteredExperience]);

  // Current active item
  const safeActiveIndex = Math.min(activeIndex, Math.max(filteredExperience.length - 1, 0));
  const activeItem = filteredExperience[safeActiveIndex] || filteredExperience[0];
  const currentDate = formattedDates[safeActiveIndex] || '';

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Update active card based on scroll position in viewport
  const updateFocalCard = useCallback(() => {
    if (!timelineRef.current || cardRefs.current.length === 0) return;
    const focalY = window.innerHeight * 0.45;
    let closestIndex = 0;
    let minDistance = Infinity;

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cardCenter = rect.top + rect.height / 2;
      const dist = Math.abs(cardCenter - focalY);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = idx;
      }
    });

    setActiveIndex((prev) => (prev !== closestIndex ? closestIndex : prev));
  }, []);

  // Setup GSAP ScrollTriggers & Scroll Listener
  const setupScrollTriggers = useCallback(() => {
    // Kill existing triggers
    triggersRef.current.forEach((t) => t.kill());
    triggersRef.current = [];

    if (isMobile || prefersReduced || !timelineRef.current) {
      return;
    }

    // 1. Overall timeline vertical progress scrub trigger
    const lineTrigger = ScrollTrigger.create({
      trigger: timelineRef.current,
      start: 'top 60%',
      end: 'bottom 60%',
      scrub: 0.2,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
        updateFocalCard();
      },
    });
    triggersRef.current.push(lineTrigger);

    // 2. Pin the left HUD panel alongside the right timeline
    if (leftPanelRef.current) {
      const pinTrigger = ScrollTrigger.create({
        trigger: timelineRef.current,
        pin: leftPanelRef.current,
        start: 'top 120px',
        end: 'bottom bottom',
        pinSpacing: false,
        anticipatePin: 1,
      });
      triggersRef.current.push(pinTrigger);
    }

    ScrollTrigger.refresh();
  }, [isMobile, prefersReduced, updateFocalCard]);

  // Handle filter selection
  const handleFilterClick = (cat: FilterCategory) => {
    setFilter(cat);
    setActiveIndex(0);
    setScrollProgress(0);
    playSound('click');

    setTimeout(() => {
      ScrollTrigger.refresh();
      updateFocalCard();
    }, 200);
  };

  // Scroll to specific card when clicked
  const scrollToCard = (index: number) => {
    setActiveIndex(index);
    playSound('click');
    const targetEl = cardRefs.current[index];
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Setup triggers & scroll listener lifecycle
  useEffect(() => {
    const timer = setTimeout(() => {
      setupScrollTriggers();
      updateFocalCard();
    }, 100);

    // Continuous scroll listener for immediate focal card updates
    window.addEventListener('scroll', updateFocalCard, { passive: true });

    // Refresh on font load
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
        updateFocalCard();
      });
    }

    // Refresh on resize
    const handleResize = () => {
      ScrollTrigger.refresh();
      updateFocalCard();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', updateFocalCard);
      window.removeEventListener('resize', handleResize);
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, [setupScrollTriggers, updateFocalCard]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 px-4 md:px-8 max-w-7xl mx-auto relative z-10"
    >
      {/* Section Header */}
      <div className="mb-12">
        <SectionHeading
          index="04"
          label="PROFESSIONAL EXPERIENCE"
          title="Production internships, mentoring & system design."
          subtitle="From quant dev workflows and AI system evaluations to high-throughput full-stack platforms."
        />

        {/* Filter Chips Row with FLIP Animation */}
        <div className="flex flex-wrap items-center gap-2.5 mt-6 font-mono text-xs">
          <span className="text-gray-500 flex items-center gap-1.5 mr-2 font-bold uppercase text-[11px]">
            <Filter size={13} className="text-accent-lime" />
            FILTER:
          </span>

          {(['All', 'Engineering', 'AI', 'Mentoring'] as FilterCategory[]).map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => handleFilterClick(cat)}
                className={`relative px-4 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer select-none ${
                  isActive ? 'text-black font-bold' : 'text-gray-400 hover:text-white'
                }`}
                data-cursor="FILTER"
              >
                {/* FLIP animated pill background */}
                {isActive && (
                  <motion.div
                    layoutId="experience-filter-pill"
                    className="absolute inset-0 rounded-full bg-accent-lime shadow-[0_0_16px_rgba(198,255,61,0.35)]"
                    transition={{ duration: 0.35, ease: MOTION_EASINGS.easeOutExpo }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Layout: Pinned Left HUD Telemetry + Right Flowing Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start relative">
        {/* Pinned Left Telemetry HUD Panel (Desktop Only): pinned via GSAP ScrollTrigger & sticky fallback */}
        <div className="hidden lg:block lg:col-span-5 sticky top-28 self-start w-full">
          <div ref={leftPanelRef} className="w-full">
            <div className="p-6 md:p-7 rounded-2xl bg-[#0E1016] border border-white/10 shadow-2xl relative overflow-hidden space-y-6">
            {/* Visual Laser Connector: points directly at active timeline node */}
            <div className="absolute -right-3 top-10 w-3 h-[2px] bg-accent-lime shadow-[0_0_8px_rgba(198,255,61,0.8)]" />
            <div className="absolute -right-4 top-[37px] w-2 h-2 rounded-full bg-accent-lime shadow-[0_0_12px_rgba(198,255,61,1)]" />

            {/* Background subtle cyber grid */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#38bdf8_1px,transparent_1px),linear-gradient(to_bottom,#38bdf8_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            {/* Live Counter & Status Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/5 relative z-10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-lime animate-pulse" />
                <span className="font-mono text-xs text-gray-300 font-bold uppercase tracking-wider">
                  ROLE PROGRESSION
                </span>
              </div>

              <LiveCounter current={safeActiveIndex + 1} total={filteredExperience.length} />
            </div>

            {/* Large Monospace Morphing Date Label */}
            <div className="relative z-10">
              <div className="font-mono text-[11px] text-gray-400 uppercase tracking-widest mb-2 font-semibold flex items-center gap-1.5">
                <Calendar size={12} className="text-accent-lime" />
                <span>ACTIVE TENURE PERIOD</span>
              </div>
              <DateRollLabel
                date={currentDate}
                className="text-3xl sm:text-4xl lg:text-5xl font-mono font-black"
              />
            </div>

            {/* Active Role Quick Overview Card */}
            {activeItem && (
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: MOTION_EASINGS.easeOutExpo }}
                className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2 relative z-10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-white font-display font-bold text-lg">
                    {activeItem.company}
                  </span>
                  <Chip
                    size="sm"
                    variant={
                      activeItem.category === 'AI'
                        ? 'purple'
                        : activeItem.category === 'Engineering'
                        ? 'lime'
                        : 'blue'
                    }
                  >
                    {activeItem.category}
                  </Chip>
                </div>

                <p className="text-xs font-mono text-accent-lime font-semibold">
                  {activeItem.role}
                </p>
              </motion.div>
            )}

            {/* Scrub Milestone Indicator */}
            <div className="pt-2 border-t border-white/5 font-mono text-xs relative z-10">
              <div className="flex items-center justify-between text-[11px] text-gray-400 mb-2 font-semibold">
                <span>TIMELINE COMPLETION</span>
                <span className="text-accent-lime font-bold">
                  {Math.round(scrollProgress * 100)}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-sky-400 via-emerald-400 to-accent-lime rounded-full"
                  style={{ width: `${Math.max(scrollProgress * 100, 5)}%` }}
                />
              </div>
            </div>

            {/* Quick Role Navigation Pills */}
            <div className="pt-2 relative z-10">
              <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest block mb-2 font-semibold">
                JUMP TO ROLE:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {filteredExperience.map((item, idx) => {
                  const isCurrent = idx === safeActiveIndex;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToCard(idx)}
                      className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-accent-lime text-black font-bold shadow-[0_0_12px_rgba(198,255,61,0.3)]'
                          : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5'
                      }`}
                    >
                      {item.company}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

        {/* Right Column: Full Interactive Timeline with ALL Cards Visible */}
        <div ref={timelineRef} className="lg:col-span-7 relative pl-8 sm:pl-10 space-y-8">
          {/* Vertical Continuous Timeline Rail */}
          <div className="absolute left-0 top-3 bottom-8 w-[2px] bg-white/10">
            {/* Scrubbed Gradient Fill Line */}
            <motion.div
              className="w-full bg-gradient-to-b from-sky-400 via-emerald-400 to-accent-lime origin-top rounded-full shadow-[0_0_12px_rgba(198,255,61,0.6)]"
              style={{
                height: `${Math.min(Math.max(scrollProgress * 100, 4), 100)}%`,
              }}
              transition={{ duration: 0.15 }}
            />
          </div>

          {/* Cards List: ALL Cards Visible, Active Card Elevated */}
          <AnimatePresence mode="popLayout">
            {filteredExperience.map((item, idx) => {
              const isActive = idx === safeActiveIndex;

              return (
                <motion.div
                  layout
                  layoutId={`exp-card-${item.id}`}
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onClick={() => scrollToCard(idx)}
                  className="relative group transition-all duration-300"
                >
                  {/* Glowing Node Dot on Timeline */}
                  <div
                    className={`absolute -left-[39px] sm:-left-[47px] top-7 rounded-full border-2 border-[#07080B] transition-all duration-300 ${
                      isActive
                        ? 'w-4 h-4 -left-[41px] sm:-left-[49px] bg-accent-lime shadow-[0_0_16px_rgba(198,255,61,0.9)] scale-110'
                        : 'w-3 h-3 bg-gray-500 group-hover:bg-white'
                    }`}
                  />

                  {/* Card Body */}
                  <div
                    className={`rounded-2xl p-6 sm:p-8 transition-all duration-300 border shadow-xl relative overflow-hidden ${
                      isActive
                        ? 'bg-[#0E1016] border-white/25 shadow-[0_12px_36px_rgba(0,0,0,0.7),0_0_24px_rgba(198,255,61,0.12)] scale-[1.01]'
                        : 'bg-[#0E1016]/80 border-white/10 opacity-75 hover:opacity-100 hover:border-white/20 hover:scale-[1.005]'
                    }`}
                  >
                    {/* Active Highlight Accent Top Strip */}
                    {isActive && (
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-400 via-emerald-400 to-accent-lime" />
                    )}

                    {/* Header: Company, Role, Category, Date */}
                    <div className="flex flex-wrap items-start justify-between gap-3 pb-4 mb-4 border-b border-white/5">
                      <div>
                        <div className="flex items-center gap-3">
                          <h3
                            className={`text-xl sm:text-2xl font-display font-bold transition-colors ${
                              isActive ? 'text-white' : 'text-gray-200 group-hover:text-white'
                            }`}
                          >
                            {item.company}
                          </h3>
                          <Chip
                            size="sm"
                            variant={
                              item.category === 'AI'
                                ? 'purple'
                                : item.category === 'Engineering'
                                ? 'lime'
                                : 'blue'
                            }
                          >
                            {item.category}
                          </Chip>
                        </div>
                        <div className="text-sm font-mono text-accent-lime mt-1 font-semibold">
                          {item.role}
                        </div>
                      </div>

                      <div className="font-mono text-xs text-gray-400 flex items-center gap-1.5 bg-white/[0.04] px-3 py-1.5 rounded-lg border border-white/5">
                        <Calendar size={13} className="text-accent-lime" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    {/* Bullets List */}
                    <div className="space-y-3 mb-6">
                      {item.bullets.map((bullet, bIdx) => (
                        <div
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm text-gray-300 font-light leading-relaxed"
                        >
                          <span className="text-accent-lime font-mono text-xs mt-1 shrink-0 font-bold">
                            ▸
                          </span>
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>

                    {/* Skills Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 rounded bg-white/[0.03] border border-white/5 text-[11px] font-mono text-gray-400"
                        >
                          #{skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
