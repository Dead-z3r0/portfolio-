import React, { useRef, useState } from 'react';
import { ExternalLink, Github, Cpu, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/content';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Chip } from '../components/ui/Chip';
import { Button } from '../components/ui/Button';
import { useModalStore } from '../stores/useModalStore';
import { useCursorStore } from '../stores/useCursorStore';
import { playSound } from '../lib/utils';
import { RaceConditionSimulator } from '../components/demos/RaceConditionSimulator';
import { ZeroTrustRedactor } from '../components/demos/ZeroTrustRedactor';

export const ProjectsSection: React.FC = () => {
  const { openProject } = useModalStore();

  return (
    <section id="projects" className="py-24 px-4 md:px-8 max-w-6xl mx-auto relative z-10">
      <SectionHeading
        index="02"
        label="FEATURED SYSTEMS & ARCHITECTURES"
        title="High-concurrency engines & client-side AI."
        subtitle="Production-grade distributed systems and zero-trust intelligence engineered with zero compromises."
      />

      {/* Large Case Study Cards */}
      <div className="space-y-16">
        {PORTFOLIO_DATA.projects.map((project: Project, idx: number) => (
          <ProjectCard key={project.id} project={project} index={idx} onOpen={() => openProject(project)} />
        ))}
      </div>

      {/* More on GitHub Row */}
      <div className="mt-16 p-8 rounded-2xl bg-white dark:bg-base-surface/60 border border-slate-200 dark:border-white/10 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-1">
            Explore Open Source Repositories & Tools
          </h3>
          <p className="text-sm text-slate-600 dark:text-gray-400 font-light">
            Additional algorithmic solutions, contest editorial codes, and experimental system architectures.
          </p>
        </div>

        <a
          href={PORTFOLIO_DATA.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0"
        >
          <Button variant="ghost" icon={<Github size={16} />}>
            Visit GitHub @Dead-z3r0
          </Button>
        </a>
      </div>
    </section>
  );
};

// 3D Tilt Project Card with Cursor Spotlight
const ProjectCard: React.FC<{
  project: Project;
  index: number;
  onOpen: () => void;
}> = ({ project, index, onOpen }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 });
  const { setCursorType, resetCursor } = useCursorStore();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Spotlight percentage
    setSpotlightPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });

    // Gentle 3D Tilt
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotX = ((y - centerY) / centerY) * -4;
    const rotY = ((x - centerX) / centerX) * 4;
    setRotateX(rotX);
    setRotateY(rotY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    resetCursor();
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setCursorType('view', 'INSPECT')}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: 'transform 0.15s ease-out',
      }}
      className="relative rounded-3xl bg-white dark:bg-base-surface border border-slate-200 dark:border-white/10 p-6 md:p-10 shadow-xl dark:shadow-2xl overflow-hidden group"
    >
      {/* Interactive Cursor Spotlight Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(56, 189, 248, 0.1), transparent 40%)`,
        }}
      />

      {/* Top Header: System ID, Category, Quick Links */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-white/5 relative z-10">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-emerald-700 dark:text-accent-lime font-bold">
            0{index + 1} // ARCHITECTURE
          </span>
          <Chip size="sm" variant={project.category.includes('AI') ? 'purple' : 'blue'}>
            {project.category}
          </Chip>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.stopPropagation();
              playSound('click');
            }}
            className="p-2 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg border border-slate-200 dark:border-white/5 transition-colors"
            title="GitHub Source Code"
          >
            <Github size={16} />
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.stopPropagation();
              playSound('click');
            }}
            className="p-2 text-slate-600 dark:text-gray-400 hover:text-emerald-700 dark:hover:text-accent-lime bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg border border-slate-200 dark:border-white/5 transition-colors"
            title="Live Production Deployment"
          >
            <ExternalLink size={16} />
          </a>
        </div>
      </div>

      {/* Card Body: Title, Subtitle, Description */}
      <div className="py-6 relative z-10">
        <h3
          onClick={() => {
            playSound('click');
            onOpen();
          }}
          className="text-2xl md:text-4xl font-display font-bold text-slate-900 dark:text-white mb-2 cursor-pointer group-hover:text-emerald-700 dark:group-hover:text-accent-lime transition-colors inline-flex items-center gap-2"
        >
          <span>{project.title}</span>
          <ArrowUpRight size={22} className="opacity-0 group-hover:opacity-100 transition-opacity" />
        </h3>
        <p className="text-sky-700 dark:text-sky-300/80 font-mono text-xs md:text-sm mb-4 font-medium">
          {project.subtitle}
        </p>
        <p className="text-slate-600 dark:text-gray-300 text-sm md:text-base font-light leading-relaxed max-w-4xl mb-6">
          {project.description}
        </p>

        {/* Tech Stack Chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.stack.map((tech: string) => (
            <Chip key={tech} size="sm" variant="outline">
              {tech}
            </Chip>
          ))}
        </div>

        {/* Embedded Interactive Demo / Simulator Section */}
        {project.hasInteractiveDemo && (
          <div className="my-6 p-4 md:p-6 rounded-2xl bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200 dark:border-white/10 font-mono text-xs">
              <span className="flex items-center gap-2 text-emerald-700 dark:text-accent-lime font-bold">
                {project.demoType === 'ncd-cas' ? <Cpu size={15} /> : <ShieldCheck size={15} />}
                <span>
                  LIVE INTERACTIVE PROOF: {project.demoType === 'ncd-cas' ? 'RACE CONDITION SIMULATOR' : 'ZERO-TRUST REDACTOR'}
                </span>
              </span>
              <span className="text-slate-500 dark:text-gray-500 hidden sm:inline">ENGINE_STATE: READY</span>
            </div>

            {project.demoType === 'ncd-cas' && <RaceConditionSimulator />}
            {project.demoType === 'zero-trust-sanitizer' && <ZeroTrustRedactor />}
          </div>
        )}

        {/* Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 border-t border-slate-100 dark:border-white/5 font-mono text-center md:text-left">
          {project.metrics.map((m: { label: string; value: string }) => (
            <div key={m.label} className="p-3 bg-slate-50 dark:bg-white/[0.02] rounded-xl border border-slate-200 dark:border-white/5">
              <div className="text-emerald-700 dark:text-accent-lime text-base md:text-lg font-bold">{m.value}</div>
              <div className="text-[10px] text-slate-500 dark:text-gray-400 uppercase tracking-wider mt-0.5">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA to trigger full case study */}
      <div className="pt-4 flex items-center justify-between relative z-10 border-t border-slate-100 dark:border-white/5">
        <button
          onClick={() => {
            playSound('click');
            onOpen();
          }}
          className="text-xs font-mono text-slate-700 dark:text-gray-300 hover:text-emerald-700 dark:hover:text-accent-lime flex items-center gap-2 transition-colors cursor-pointer font-medium"
        >
          <span>READ FULL TECHNICAL SPECIFICATION</span>
          <ArrowUpRight size={14} />
        </button>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-mono text-sky-700 dark:text-sky-400 hover:text-sky-900 dark:hover:text-sky-300 flex items-center gap-1.5 transition-colors font-medium"
        >
          <span>LAUNCH DEMO</span>
          <ExternalLink size={13} />
        </a>
      </div>
    </div>
  );
};
