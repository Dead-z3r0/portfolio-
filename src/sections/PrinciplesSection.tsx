import React from 'react';
import { Cpu, ShieldCheck, BookOpen } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/content';
import { SectionHeading } from '../components/ui/SectionHeading';

export const PrinciplesSection: React.FC = () => {
  const icons = [
    <Cpu size={24} className="text-accent-lime" />,
    <ShieldCheck size={24} className="text-sky-400" />,
    <BookOpen size={24} className="text-purple-400" />,
  ];

  return (
    <section className="py-20 px-4 md:px-8 max-w-6xl mx-auto relative z-10">
      <SectionHeading
        index="06"
        label="ENGINEERING PHILOSOPHY"
        title="How I think & architect systems."
        subtitle="Three non-negotiable principles guiding every line of concurrent, client-side, and algorithmic code."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PORTFOLIO_DATA.principles.map((p: { title: string; tagline: string; description: string; provenBy: string }, idx: number) => (
          <div
            key={p.title}
            className="p-8 rounded-2xl bg-base-surface border border-white/10 hover:border-white/20 transition-all shadow-xl group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {icons[idx]}
              </div>

              <h3 className="text-xl font-display font-bold text-white mb-2">
                {p.title}
              </h3>

              <div className="font-mono text-xs text-sky-300/80 mb-4 font-semibold">
                "{p.tagline}"
              </div>

              <p className="text-sm text-gray-300 font-light leading-relaxed">
                {p.description}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-white/5 font-mono text-[11px] text-gray-400">
              <span className="text-gray-500 block text-[10px] uppercase">Validated in:</span>
              <span className="text-accent-lime font-semibold">{p.provenBy}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
