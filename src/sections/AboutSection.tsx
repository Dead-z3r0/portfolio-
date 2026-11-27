import React, { useEffect, useState, useRef } from 'react';
import { GraduationCap, Award, MapPin, Sparkles, Terminal, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/content';
import { SectionHeading } from '../components/ui/SectionHeading';
import { CrowLogo } from '../components/ui/CrowLogo';

export const AboutSection: React.FC = () => {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 px-4 md:px-8 max-w-6xl mx-auto relative z-10"
    >
      <SectionHeading
        index="01"
        label="IDENTITY & EDUCATION"
        title="Engineering speed, atomicity, and privacy."
        subtitle="Bridging theoretical algorithmic mastery with high-throughput production infrastructure."
      />

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
        {/* Left Column: Stylized Portrait Frame */}
        <div className="lg:col-span-5 relative group">
          {/* Ambient Glow */}
          <div className="absolute -inset-2 bg-gradient-to-r from-sky-500/20 via-accent-lime/20 to-purple-500/20 rounded-2xl blur-xl opacity-40 dark:opacity-50 group-hover:opacity-70 transition duration-500 pointer-events-none" />

          {/* Futuristic Cyber Frame */}
          <div className="relative bg-white dark:bg-base-surface border border-slate-200 dark:border-white/10 rounded-2xl p-4 overflow-hidden shadow-xl dark:shadow-2xl">
            {/* Top HUD bar */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 dark:border-white/10 font-mono text-[11px] text-slate-500 dark:text-gray-400">
              <span className="flex items-center gap-1.5 text-emerald-700 dark:text-accent-lime font-bold">
                <Terminal size={12} />
                OPERATOR // ABHISHEK
              </span>
              <span>IIITV_CSE_2028</span>
            </div>

            {/* Photo / Duotone Visual Placeholder */}
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-200/80 dark:from-[#07080B] via-transparent to-transparent z-10" />

              {/* Replaceable <img> slot */}
              <img
                src={PORTFOLIO_DATA.personal.avatarUrl}
                alt={PORTFOLIO_DATA.personal.name}
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
                className="w-full h-full object-cover object-top grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
              />

              {/* Stylized geometric insignia overlay when no photo */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-0">
                <CrowLogo size={80} />
                <div className="mt-4 font-display font-bold text-lg text-slate-900 dark:text-white">
                  Abhishek Pandey
                </div>
                <div className="text-xs font-mono text-emerald-700 dark:text-accent-lime font-semibold mt-1">
                  [SilverCrow]
                </div>
                <p className="text-[11px] text-slate-600 dark:text-gray-400 font-mono mt-3 max-w-[220px]">
                  Quant Dev & AI Intern @ QuantCore · IIIT Vadodara
                </p>
              </div>

              {/* Biometric overlay data */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between font-mono text-[10px] text-slate-800 dark:text-gray-300 bg-white/90 dark:bg-black/60 backdrop-blur-md p-2.5 rounded-lg border border-slate-200 dark:border-white/10 shadow-sm">
                <div className="flex items-center gap-1.5">
                  <MapPin size={12} className="text-sky-600 dark:text-sky-400" />
                  <span>IIIT Vadodara / Bhopal</span>
                </div>
                <span className="text-emerald-700 dark:text-accent-lime font-bold">STATUS: ACTIVE</span>
              </div>
            </div>

            {/* Bottom metadata tags */}
            <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-[11px]">
              <div className="p-2 rounded-lg bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                <span className="text-slate-500 dark:text-gray-500 block text-[10px]">HANDLE:</span>
                <span className="text-slate-900 dark:text-white font-semibold">SilverCrow</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                <span className="text-slate-500 dark:text-gray-500 block text-[10px]">DISCIPLINE:</span>
                <span className="text-emerald-700 dark:text-accent-lime font-semibold">Concurrency / AI</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Confident Bio & Education Timeline */}
        <div className="lg:col-span-7 space-y-8">
          {/* Confident First-Person Bio */}
          <div className="space-y-4 text-base md:text-lg text-slate-700 dark:text-gray-300 font-light leading-relaxed">
            {PORTFOLIO_DATA.personal.bio.map((paragraph: string, idx: number) => (
              <p key={idx} className="first:text-slate-900 dark:first:text-white first:font-normal">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Quick Highlights Pills */}
          <div className="flex flex-wrap gap-3 pt-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 text-sky-800 dark:text-sky-300 border border-sky-500/30 text-xs font-mono">
              <Sparkles size={14} />
              Codeforces Expert (Top 2.8%)
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/30 text-xs font-mono">
              <Award size={14} />
              Knight on LeetCode
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 text-xs font-mono">
              <CheckCircle2 size={14} />
              Eolymp Contest Author
            </span>
          </div>

          {/* Minimal Education Timeline */}
          <div className="pt-6 border-t border-slate-200 dark:border-white/10 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-700 dark:text-accent-lime font-bold">
              <GraduationCap size={16} />
              <span>Academic Foundations</span>
            </div>

            <div className="space-y-6 relative pl-6 border-l border-slate-200 dark:border-white/10">
              {PORTFOLIO_DATA.education.map((edu: { institution: string; period: string; degree: string; grade: string; details: string }, idx: number) => (
                <div key={idx} className="relative group">
                  {/* Glowing Node Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-accent-lime ring-4 ring-white dark:ring-[#07080B] group-hover:scale-125 transition-transform" />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-slate-900 dark:text-white font-display font-semibold text-base group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors">
                      {edu.institution}
                    </h4>
                    <span className="font-mono text-xs text-slate-500 dark:text-gray-400 bg-slate-100 dark:bg-white/5 px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-white/5">
                      {edu.period}
                    </span>
                  </div>

                  <div className="text-sm text-sky-700 dark:text-sky-400 font-mono mt-1 font-medium">
                    {edu.degree} · <span className="text-emerald-700 dark:text-accent-lime font-semibold">{edu.grade}</span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-gray-400 mt-1.5 font-light leading-relaxed">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Animated Stat Strip (Count-Up on Scroll) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white dark:bg-base-surface/80 border border-slate-200 dark:border-white/10 rounded-2xl backdrop-blur-md shadow-lg dark:shadow-xl">
        {PORTFOLIO_DATA.stats.slice(0, 4).map((st: { value: number; label: string; prefix?: string; suffix?: string; subtext?: string }) => (
          <StatCounterItem key={st.label} stat={st} inView={inView} />
        ))}
      </div>
    </section>
  );
};

// Subcomponent for Animated Stat Counter
const StatCounterItem: React.FC<{
  stat: {
    value: number;
    label: string;
    prefix?: string;
    suffix?: string;
    subtext?: string;
  };
  inView: boolean;
}> = ({ stat, inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = stat.value / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= stat.value) {
        setCount(stat.value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, stat.value]);

  return (
    <div className="p-3 text-center md:text-left border-r last:border-r-0 border-slate-200 dark:border-white/5">
      <div className="font-display font-bold text-3xl md:text-4xl text-slate-900 dark:text-white tracking-tight">
        {stat.prefix || ''}
        {count.toLocaleString()}
        {stat.suffix || ''}
      </div>
      <div className="font-mono text-xs text-emerald-700 dark:text-accent-lime font-bold mt-1">
        {stat.label}
      </div>
      {stat.subtext && (
        <div className="text-[11px] text-slate-500 dark:text-gray-500 font-mono mt-0.5">{stat.subtext}</div>
      )}
    </div>
  );
};
