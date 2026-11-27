import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, ShieldAlert, Cpu } from 'lucide-react';
import { useModalStore } from '../../stores/useModalStore';
import { Button } from './Button';
import { Chip } from './Chip';
import { RaceConditionSimulator } from '../demos/RaceConditionSimulator';
import { ZeroTrustRedactor } from '../demos/ZeroTrustRedactor';

export const Modal: React.FC = () => {
  const { activeProject, closeProject } = useModalStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProject();
    };

    if (activeProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject, closeProject]);

  return (
    <AnimatePresence>
      {activeProject && (
        <div className="fixed inset-0 z-[9000] flex items-center justify-center p-3 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeProject}
            className="fixed inset-0 bg-black/70 dark:bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-4xl bg-white dark:bg-base-surface border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col text-slate-900 dark:text-white"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between p-5 md:p-6 bg-white/95 dark:bg-base-surface/95 backdrop-blur-md border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-emerald-700 dark:text-accent-lime font-bold">
                  // CASE_STUDY: {activeProject.id.toUpperCase()}
                </span>
                <Chip size="sm" variant="blue">
                  {activeProject.category}
                </Chip>
              </div>

              <button
                onClick={closeProject}
                aria-label="Close modal"
                className="p-2 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Content Scrollable Area */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-8">
              {/* Title & Subtitle */}
              <div>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-slate-900 dark:text-white mb-2">
                  {activeProject.title}
                </h3>
                <p className="text-slate-600 dark:text-gray-300 text-sm md:text-base font-light leading-relaxed">
                  {activeProject.subtitle}
                </p>

                {/* Tech stack chips */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {activeProject.stack.map((tech) => (
                    <Chip key={tech} size="sm" variant="outline">
                      {tech}
                    </Chip>
                  ))}
                </div>
              </div>

              {/* Metrics Strip */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 rounded-xl font-mono text-center">
                {activeProject.metrics.map((m) => (
                  <div key={m.label} className="p-2">
                    <div className="text-emerald-700 dark:text-accent-lime text-lg md:text-xl font-bold">{m.value}</div>
                    <div className="text-slate-500 dark:text-gray-400 text-[11px] uppercase tracking-wider mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Demo if applicable */}
              {activeProject.hasInteractiveDemo && (
                <div className="border border-slate-200 dark:border-white/10 rounded-2xl p-4 md:p-6 bg-slate-50 dark:bg-base-raised/60">
                  <div className="flex items-center gap-2 mb-4 font-mono text-xs text-sky-700 dark:text-sky-400 font-bold uppercase tracking-wider">
                    <Cpu size={16} />
                    <span>★ Embedded Architecture Simulator</span>
                  </div>
                  {activeProject.demoType === 'ncd-cas' && <RaceConditionSimulator />}
                  {activeProject.demoType === 'zero-trust-sanitizer' && <ZeroTrustRedactor />}
                </div>
              )}

              {/* Problem Section */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-mono text-xs uppercase tracking-wider font-semibold">
                  <ShieldAlert size={16} />
                  <span>The Core Engineering Problem</span>
                </div>
                <p className="text-slate-700 dark:text-gray-300 text-sm md:text-base leading-relaxed bg-rose-50 dark:bg-rose-500/[0.03] border-l-2 border-rose-500/40 p-4 rounded-r-lg">
                  {activeProject.problem}
                </p>
              </div>

              {/* Approach Section */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400 font-mono text-xs uppercase tracking-wider font-semibold">
                  <Cpu size={16} />
                  <span>The Algorithmic Approach</span>
                </div>
                <p className="text-slate-700 dark:text-gray-300 text-sm md:text-base leading-relaxed bg-sky-50 dark:bg-sky-500/[0.03] border-l-2 border-sky-500/40 p-4 rounded-r-lg">
                  {activeProject.approach}
                </p>
              </div>

              {/* Architecture Deep Dive */}
              <div>
                <h4 className="font-mono text-xs text-slate-600 dark:text-gray-400 uppercase tracking-wider font-semibold mb-3">
                  Architecture Specifications
                </h4>
                <div className="space-y-2.5">
                  {activeProject.architecture.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 rounded-xl text-sm text-slate-700 dark:text-gray-300"
                    >
                      <span className="font-mono text-xs text-emerald-700 dark:text-accent-lime font-bold mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Impact & Results */}
              <div>
                <h4 className="font-mono text-xs text-slate-600 dark:text-gray-400 uppercase tracking-wider font-semibold mb-3">
                  Production Impact & Benchmarks
                </h4>
                <div className="space-y-2">
                  {activeProject.impact.map((imp, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-gray-200">
                      <CheckCircle2 size={16} className="text-emerald-600 dark:text-accent-lime shrink-0 mt-0.5" />
                      <span>{imp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer with Actions */}
            <div className="sticky bottom-0 z-20 p-5 bg-white/95 dark:bg-base-surface/95 backdrop-blur-md border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-500 dark:text-gray-400 font-mono hidden sm:inline">
                Press <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-white/10 rounded">ESC</kbd> to return
              </span>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href={activeProject.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial"
                >
                  <Button variant="ghost" size="sm" icon={<Github size={15} />}>
                    Source Code
                  </Button>
                </a>
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial"
                >
                  <Button variant="primary" size="sm" icon={<ExternalLink size={15} />}>
                    Open Live Deployment
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
