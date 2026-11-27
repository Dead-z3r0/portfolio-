import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/content';
import { SectionHeading } from '../components/ui/SectionHeading';
import { playSound } from '../lib/utils';
import { Cpu, Terminal, Database, Code, Shield } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const clusterIcons: Record<string, React.ReactNode> = {
    Languages: <Code size={16} className="text-accent-lime" />,
    'Frontend & State': <Terminal size={16} className="text-sky-400" />,
    'Backend & Databases': <Database size={16} className="text-indigo-400" />,
    'Tools & Systems': <Cpu size={16} className="text-purple-400" />,
    'Core CS & AI': <Shield size={16} className="text-emerald-400" />,
  };

  return (
    <section id="skills" className="py-24 px-4 md:px-8 max-w-6xl mx-auto relative z-10">
      <SectionHeading
        index="05"
        label="TECHNICAL ECOSYSTEM & STACK"
        title="Constellation of tools, primitives & engines."
        subtitle="Hovering nodes highlights interconnected architectural projects where they were deployed under load."
      />

      {/* Interactive Skill Constellation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PORTFOLIO_DATA.skills.clusters.map((cluster: { name: string; description: string; nodes: string[]; relatedProjectIds: string[] }) => (
          <div
            key={cluster.name}
            className="rounded-2xl bg-base-surface border border-white/10 p-6 shadow-xl relative overflow-hidden group hover:border-white/20 transition-all"
          >
            {/* Cluster Header */}
            <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-white/5">
              {clusterIcons[cluster.name] || <Code size={16} />}
              <div>
                <h3 className="font-display font-bold text-white text-base">
                  {cluster.name}
                </h3>
                <p className="text-[11px] font-mono text-gray-500">
                  {cluster.description}
                </p>
              </div>
            </div>

            {/* Nodes in Cluster */}
            <div className="flex flex-wrap gap-2">
              {cluster.nodes.map((node: string) => {
                const isSelected = activeNode === node;
                return (
                  <button
                    key={node}
                    onMouseEnter={() => {
                      setActiveNode(node);
                      playSound('hover');
                    }}
                    onMouseLeave={() => setActiveNode(null)}
                    className={`px-3 py-1.5 rounded-xl font-mono text-xs transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-accent-lime text-black font-bold border-accent-lime shadow-[0_0_15px_rgba(198,255,61,0.4)] scale-105'
                        : 'bg-white/[0.03] text-gray-300 border-white/10 hover:border-white/30 hover:bg-white/[0.08]'
                    }`}
                  >
                    {node}
                  </button>
                );
              })}
            </div>

            {/* Related Project Connections */}
            <div className="mt-6 pt-3 border-t border-white/5 font-mono text-[11px] text-gray-400">
              <span className="text-gray-500 text-[10px] block uppercase mb-1">
                Linked Systems:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {cluster.relatedProjectIds.map((pid: string) => (
                  <span
                    key={pid}
                    className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-300 border border-sky-500/20 text-[10px]"
                  >
                    #{pid}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
