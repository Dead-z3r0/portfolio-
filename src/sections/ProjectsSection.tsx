import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Cpu, ShieldCheck, Database } from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/content';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Chip } from '../components/ui/Chip';
import { Button } from '../components/ui/Button';
import { useModalStore } from '../stores/useModalStore';
import { WalkthroughModal } from '../components/demos/WalkthroughModal';
import { playSound } from '../lib/utils';
import { MOTION_EASINGS } from '../lib/motion';

export const ProjectsSection: React.FC = () => {
  const { openProject } = useModalStore();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Big outcome statements for each project
  const PROJECT_OUTCOMES: Record<string, { outcome: string; visualType: string; accentColor: string }> = {
    'ncd-engine': {
      outcome: 'Atomic CAS state machine handling 10,000+ parallel allocations with 0.00% over-allocation drift and 25ms arrival normalization.',
      visualType: 'concurrency',
      accentColor: '#38BDF8',
    },
    'zero-trust-ai': {
      outcome: '100% offline on-device client PII redaction running Hugging Face BERT at locked 60 FPS via WebGPU compute shaders.',
      visualType: 'webgpu',
      accentColor: '#A855F7',
    },
    'coding-gurukul': {
      outcome: 'Full-stack platform serving 50+ students with sub-200ms problem synchronization, indexed MongoDB Atlas, and 100% uptime.',
      visualType: 'fullstack',
      accentColor: '#C6FF3D',
    },
  };

  return (
    <section id="projects" className="py-28 px-4 md:px-8 max-w-7xl mx-auto relative z-10">
      <SectionHeading
        index="04"
        label="FEATURED ARCHITECTURES"
        title="High-concurrency systems & on-device intelligence."
        subtitle="Large-scale distributed engines and client-side AI systems built with mathematical rigor and zero compromises."
      />

      {/* Big Image-Led Project Cards Deck with Sibling Dimming */}
      <div className="space-y-12 mt-12">
        {PORTFOLIO_DATA.projects.map((project: Project, idx: number) => {
          const isHovered = hoveredId === project.id;
          const isDimmed = hoveredId !== null && !isHovered;
          const meta = PROJECT_OUTCOMES[project.id] || {
            outcome: project.description,
            visualType: 'default',
            accentColor: '#38BDF8',
          };

          return (
            <motion.div
              key={project.id}
              layout
              onMouseEnter={() => {
                setHoveredId(project.id);
                playSound('hover');
              }}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => {
                playSound('click');
                openProject(project);
              }}
              animate={{
                opacity: isDimmed ? 0.6 : 1,
                scale: isHovered ? 1.01 : 1,
              }}
              transition={{ duration: 0.45, ease: MOTION_EASINGS.easeOutExpo }}
              className={`group relative rounded-3xl p-6 sm:p-10 transition-colors duration-500 border bg-[#0E1016] overflow-hidden cursor-pointer shadow-2xl select-none ${
                isHovered ? 'border-white/25' : 'border-white/10'
              }`}
              data-cursor="CASE STUDY"
            >
              {/* Subtle accent glow behind card */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-700 pointer-events-none rounded-3xl"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${meta.accentColor}, transparent 70%)`,
                }}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                {/* Left Content Column */}
                <div className="lg:col-span-6 space-y-6">
                  {/* Category Chip & Index */}
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-gray-500 font-bold">
                      0{idx + 1} //
                    </span>
                    <Chip
                      size="sm"
                      variant={
                        project.category.includes('AI')
                          ? 'purple'
                          : project.category.includes('Concurrency')
                          ? 'lime'
                          : 'blue'
                      }
                    >
                      {project.category}
                    </Chip>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-white tracking-tight leading-[1.15] group-hover:text-white transition-colors">
                    {project.title}
                  </h3>

                  {/* One-Line Outcome Statement */}
                  <p className="text-sm sm:text-base text-gray-200 dark:text-gray-200 font-normal leading-relaxed">
                    {meta.outcome}
                  </p>

                  {/* Stack Chips */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.03] border border-white/5 text-gray-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Sliding "View case study ↗" Button on Hover */}
                  <div className="pt-4 flex items-center gap-3">
                    <motion.div
                      animate={{
                        x: isHovered ? 0 : -6,
                        opacity: isHovered ? 1 : 0.85,
                      }}
                      transition={{ duration: 0.35, ease: MOTION_EASINGS.easeOutExpo }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] group-hover:bg-accent-lime group-hover:text-black text-white font-mono text-xs font-bold transition-all shadow-lg border border-white/10 group-hover:border-transparent"
                    >
                      <span>View case study</span>
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </motion.div>

                    {project.liveUrl && (
                      <span className="font-mono text-xs text-gray-500 group-hover:text-gray-300 transition-colors">
                        Live deployment online ↗
                      </span>
                    )}
                  </div>
                </div>

                {/* Right Big Image / Interactive Architecture Hero Panel */}
                <div className="lg:col-span-6 overflow-hidden rounded-2xl bg-[#141822] border border-white/10 aspect-[16/10] relative flex items-center justify-center shadow-inner">
                  {/* Subtle Grid underlay */}
                  <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#38bdf8_1px,transparent_1px),linear-gradient(to_bottom,#38bdf8_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

                  {/* Image with 1.04 Ken Burns Scale on Hover */}
                  <motion.div
                    animate={{
                      scale: isHovered ? 1.04 : 1.0,
                    }}
                    transition={{ duration: 0.65, ease: MOTION_EASINGS.easeOutExpo }}
                    className="w-full h-full p-6 flex flex-col justify-between relative z-10"
                  >
                    {/* Architectural Blueprint Visual for Each Project */}
                    {project.id === 'ncd-engine' ? (
                      <div className="w-full h-full flex flex-col justify-between font-mono text-xs">
                        <div className="flex justify-between items-center text-sky-400 border-b border-white/10 pb-2">
                          <span className="font-bold flex items-center gap-1.5">
                            <Cpu size={14} />
                            ATOMIC WAL STATE MACHINE
                          </span>
                          <span className="text-accent-lime font-bold">LOCKED 0.00% DRIFT</span>
                        </div>
                        <div className="my-auto space-y-2.5 py-4">
                          <div className="flex justify-between text-gray-400 text-[11px]">
                            <span>PARALLEL ALLOCATION SIM</span>
                            <span>10,000 / 10,000</span>
                          </div>
                          <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-sky-400 to-accent-lime rounded-full"
                              animate={{ width: isHovered ? '100%' : '85%' }}
                              transition={{ duration: 0.8 }}
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                            <div className="p-2 rounded bg-black/40 border border-white/5 text-gray-300">
                              <span className="text-gray-500 block text-[9px]">NORMALIZATION</span>
                              25ms Jitter Bucket
                            </div>
                            <div className="p-2 rounded bg-black/40 border border-white/5 text-gray-300">
                              <span className="text-gray-500 block text-[9px]">AUDIT INTEGRITY</span>
                              SHA-256 Merkle Block
                            </div>
                          </div>
                        </div>
                        <div className="text-[10px] text-gray-500 flex justify-between border-t border-white/5 pt-2">
                          <span>Benchmark: 10,000 Parallel</span>
                          <span className="text-emerald-400">PASSED 100% INVARIANT</span>
                        </div>
                      </div>
                    ) : project.id === 'zero-trust-ai' ? (
                      <div className="w-full h-full flex flex-col justify-between font-mono text-xs">
                        <div className="flex justify-between items-center text-purple-400 border-b border-white/10 pb-2">
                          <span className="font-bold flex items-center gap-1.5">
                            <ShieldCheck size={14} />
                            CLIENT WEBGPU INFERENCE
                          </span>
                          <span className="text-accent-lime font-bold">AIRPLANE OPERABLE</span>
                        </div>
                        <div className="my-auto space-y-2.5 py-4">
                          <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-gray-200 text-xs">
                            <span className="text-purple-300 font-bold block mb-1">LOCAL TRANSFORMERS RUNTIME</span>
                            BERT NER model executed completely within browser compute shaders. 0 Bytes cloud transit.
                          </div>
                          <div className="flex justify-between text-[11px] text-gray-400">
                            <span>UI THREAD SPEED</span>
                            <span className="text-accent-lime font-bold">60 FPS LOCKED</span>
                          </div>
                        </div>
                        <div className="text-[10px] text-gray-500 flex justify-between border-t border-white/5 pt-2">
                          <span>GDPR & HIPAA Compliant</span>
                          <span className="text-purple-300">Sub-Word Character Tokenizer</span>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full flex flex-col justify-between font-mono text-xs">
                        <div className="flex justify-between items-center text-accent-lime border-b border-white/10 pb-2">
                          <span className="font-bold flex items-center gap-1.5">
                            <Database size={14} />
                            REAL-TIME MONGODB STREAM
                          </span>
                          <span className="text-sky-400 font-bold">100% UPTIME</span>
                        </div>
                        <div className="my-auto space-y-2 py-4">
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="p-3 rounded-lg bg-black/40 border border-white/5">
                              <span className="text-gray-500 text-[10px] block">ACTIVE ENGINEERS</span>
                              <span className="text-lg font-bold text-white">50+ Students</span>
                            </div>
                            <div className="p-3 rounded-lg bg-black/40 border border-white/5">
                              <span className="text-gray-500 text-[10px] block">API QUERY LATENCY</span>
                              <span className="text-lg font-bold text-accent-lime">&lt;200ms</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-[10px] text-gray-500 flex justify-between border-t border-white/5 pt-2">
                          <span>Full-Stack SDLC</span>
                          <span className="text-accent-lime">Zustand Client Cache</span>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Requirement 7: 60-Second Video Architecture Walkthrough */}
      <WalkthroughModal />

      {/* GitHub Repositories Link */}
      <div className="mt-16 p-8 rounded-2xl bg-[#0E1016] border border-white/10 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <h3 className="text-xl font-display font-bold text-white mb-1">
            Explore Open Source Repositories & Tools
          </h3>
          <p className="text-sm text-gray-400 font-light">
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
