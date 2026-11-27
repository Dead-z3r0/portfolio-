import React, { useState } from 'react';
import { Calendar, Filter } from 'lucide-react';
import { PORTFOLIO_DATA, ExperienceItem } from '../data/content';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Chip } from '../components/ui/Chip';
import { playSound } from '../lib/utils';

export const ExperienceSection: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Engineering' | 'AI' | 'Education & Mentoring'>('All');

  const filteredExperience = PORTFOLIO_DATA.experience.filter((item: ExperienceItem) => {
    if (filter === 'All') return true;
    return item.category === filter;
  });

  return (
    <section id="experience" className="py-24 px-4 md:px-8 max-w-6xl mx-auto relative z-10">
      <SectionHeading
        index="04"
        label="PROFESSIONAL EXPERIENCE"
        title="Production internships, mentoring & system design."
        subtitle="From quant dev workflows and AI system evaluations to high-throughput full-stack platforms."
      />

      {/* Filter Chips Row */}
      <div className="flex flex-wrap items-center gap-2.5 mb-12">
        <span className="font-mono text-xs text-slate-500 dark:text-gray-500 flex items-center gap-1 mr-2 font-bold">
          <Filter size={13} />
          FILTER:
        </span>
        {(['All', 'Engineering', 'AI', 'Education & Mentoring'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setFilter(cat);
              playSound('click');
            }}
            className={`px-4 py-1.5 rounded-full font-mono text-xs transition-all cursor-pointer ${
              filter === cat
                ? 'bg-emerald-600 dark:bg-accent-lime text-white dark:text-black font-bold shadow-md'
                : 'bg-white dark:bg-white/5 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Vertical Scroll-Driven Timeline */}
      <div className="relative pl-6 md:pl-10 border-l border-slate-200 dark:border-white/10 space-y-12">
        {filteredExperience.map((item: ExperienceItem) => (
          <ExperienceCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

// Experience Item Card with Timeline Connector
const ExperienceCard: React.FC<{
  item: ExperienceItem;
}> = ({ item }) => {
  return (
    <div className="relative group">
      {/* Glowing Node Dot on Timeline */}
      <div className="absolute -left-[31px] md:-left-[47px] top-6 w-3 h-3 rounded-full bg-emerald-600 dark:bg-accent-lime ring-4 ring-white dark:ring-[#07080B] group-hover:scale-150 transition-all duration-300 shadow-[0_0_12px_rgba(16,185,129,0.5)] dark:shadow-[0_0_12px_rgba(198,255,61,0.5)]" />

      {/* Card Content Container */}
      <div className="rounded-2xl bg-white dark:bg-base-surface border border-slate-200 dark:border-white/10 p-6 md:p-8 hover:border-slate-300 dark:hover:border-white/20 transition-all duration-300 shadow-sm group-hover:shadow-md dark:shadow-none">
        {/* Header: Company, Role, Date */}
        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 mb-4 border-b border-slate-100 dark:border-white/5">
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="text-xl md:text-2xl font-display font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors">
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
            <div className="text-sm font-mono text-emerald-700 dark:text-accent-lime mt-1 font-semibold">
              {item.role}
            </div>
          </div>

          <div className="font-mono text-xs text-slate-600 dark:text-gray-400 flex items-center gap-1.5 bg-slate-50 dark:bg-white/[0.03] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/5">
            <Calendar size={13} />
            <span>{item.period}</span>
          </div>
        </div>

        {/* Bullets List */}
        <div className="space-y-2.5 mb-6">
          {item.bullets.map((bullet: string, bIdx: number) => (
            <div key={bIdx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-gray-300 font-light leading-relaxed">
              <span className="text-emerald-600 dark:text-accent-lime font-mono text-xs mt-1 shrink-0 font-bold">▸</span>
              <span>{bullet}</span>
            </div>
          ))}
        </div>

        {/* Skills Used in Role */}
        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100 dark:border-white/5">
          {item.skills.map((skill: string) => (
            <span
              key={skill}
              className="px-2.5 py-0.5 rounded bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 text-[11px] font-mono text-slate-600 dark:text-gray-400"
            >
              #{skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
