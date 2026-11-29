import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Bot, ShieldCheck, Zap, Terminal, Send, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useChatStore } from '../stores/useChatStore';
import { playSound } from '../lib/utils';
import { MOTION_EASINGS } from '../lib/motion';

export const ResumeChatSection: React.FC = () => {
  const { openChat, sendQuery, isLoading } = useChatStore();
  const [queryInput, setQueryInput] = useState('');

  const handleLaunchStarter = (q: string) => {
    playSound('click');
    sendQuery(q);
  };

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryInput.trim() || isLoading) return;
    playSound('switch');
    sendQuery(queryInput);
    setQueryInput('');
  };

  const QUERY_PREVIEWS = [
    {
      q: 'What is your core tech stack?',
      tag: 'ARCHITECTURE',
      desc: 'Systems, C++, Python, WebGPU, distributed backends, & React.',
    },
    {
      q: 'Tell me about your recent internships',
      tag: 'EXPERIENCE',
      desc: 'QuantCore, Coding Gurukul, Newton School, AirDawg Labs, & CipherSchools.',
    },
    {
      q: 'Walk me through your top projects',
      tag: 'SYSTEMS',
      desc: 'High-concurrency NCD CAS engine, WebGPU DLP sanitizer, & full-stack apps.',
    },
    {
      q: 'What are your competitive programming ranks?',
      tag: 'ALGORITHMS',
      desc: 'Codeforces Expert (Top 2.8%), LeetCode Knight (Top 5%), & CodeChef 4-Star.',
    },
  ];

  return (
    <section id="ai-chat" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-accent-lime/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          index="03"
          label="INTERACTIVE AI PROXY"
          title="Interview my AI clone in real-time."
          subtitle="Grounded strictly in verified resume context, production architecture, and algorithmic benchmarks. Ask anything about my internships, projects, or core tech stack."
        />

        {/* Central Cyberpunk Interactive Console */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: MOTION_EASINGS.easeOutExpo }}
          className="relative rounded-3xl bg-[#0B0D14]/85 backdrop-blur-xl border border-white/10 p-6 sm:p-10 shadow-2xl overflow-hidden"
        >
          {/* Subtle top glowing hairline */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent-lime/40 to-transparent" />

          {/* Console Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/10 text-xs font-mono">
            <div className="flex items-center gap-2.5 text-gray-300">
              <span className="w-2 h-2 rounded-full bg-accent-lime shadow-[0_0_8px_#ccff00] animate-pulse" />
              <span className="text-white font-semibold tracking-wider">SYS://RESUME-AI-AGENT</span>
              <span className="text-gray-500">|</span>
              <span className="text-accent-lime/90 bg-accent-lime/10 px-2 py-0.5 rounded border border-accent-lime/20">
                GEMINI FLASH ENGINE
              </span>
            </div>

            <div className="flex items-center gap-2 text-gray-400">
              <ShieldCheck size={14} className="text-accent-lime" />
              <span className="tracking-wide">100% FACTUAL · ZERO HALLUCINATIONS</span>
            </div>
          </div>

          {/* Central Showcase / Call-to-Action */}
          <div className="py-8 sm:py-10 text-center max-w-2xl mx-auto">
            <div className="inline-flex p-3 rounded-2xl bg-white/5 border border-white/10 text-accent-lime mb-5 shadow-inner">
              <Bot size={28} />
            </div>

            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mb-3">
              Direct Recruiter Inquiries
            </h3>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-8">
              Skip static scanning. Query Abhishek's production code, system invariants, contest ranks, and internship achievements through a low-latency LLM agent with strict factual guardrails.
            </p>

            {/* The exact requested pill button */}
            <div className="flex justify-center mb-10">
              <button
                onClick={() => {
                  playSound('switch');
                  openChat();
                }}
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-black/50 hover:bg-black/75 border border-white/20 hover:border-accent-lime/70 transition-all duration-300 group cursor-pointer shadow-lg hover:shadow-[0_0_25px_rgba(204,255,0,0.2)] active:scale-95"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-accent-lime shadow-[0_0_10px_#ccff00] animate-pulse" />
                <Sparkles size={16} className="text-accent-lime group-hover:scale-110 transition-transform" />
                <span className="font-mono text-sm sm:text-base font-semibold tracking-wide text-white group-hover:text-accent-lime transition-colors">
                  Chat with My Resume
                </span>
                <ArrowRight size={15} className="text-gray-400 group-hover:text-accent-lime group-hover:translate-x-1 transition-all ml-0.5" />
              </button>
            </div>

            {/* Quick Starter Cards */}
            <div className="text-left mb-8">
              <div className="flex items-center gap-2 text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">
                <Terminal size={13} className="text-accent-lime" />
                <span>Or select a query to test instantly:</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {QUERY_PREVIEWS.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleLaunchStarter(item.q)}
                    className="p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-accent-lime/40 text-left transition-all duration-200 group cursor-pointer flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-accent-lime bg-accent-lime/10 px-1.5 py-0.5 rounded border border-accent-lime/20">
                        {item.tag}
                      </span>
                      <ArrowRight size={13} className="text-gray-500 group-hover:text-accent-lime group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-white group-hover:text-accent-lime transition-colors block mb-1">
                      "{item.q}"
                    </span>
                    <span className="text-[11px] text-gray-400 line-clamp-1">
                      {item.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Inline Ask Input */}
            <form onSubmit={handleInlineSubmit} className="relative max-w-xl mx-auto">
              <input
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="Ask custom question (e.g., 'What is his Codeforces peak?')"
                className="w-full pl-4 pr-12 py-3 rounded-xl bg-black/40 border border-white/15 focus:border-accent-lime/60 focus:outline-none text-xs sm:text-sm text-white placeholder-gray-500 font-sans transition-colors"
              />
              <button
                type="submit"
                disabled={!queryInput.trim() || isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-accent-lime text-black hover:bg-lime-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                title="Send to Resume AI"
              >
                <Send size={14} />
              </button>
            </form>
          </div>

          {/* Bottom Trust & Verification Badges */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center font-mono text-[11px] text-gray-400">
            <div className="flex items-center justify-center gap-1.5">
              <CheckCircle2 size={13} className="text-accent-lime" />
              <span>STRICT GUARDRAILS</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Zap size={13} className="text-accent-lime" />
              <span>&lt;800ms INFERENCE</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <ShieldCheck size={13} className="text-accent-lime" />
              <span>OFFICIAL PDF SOURCE</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Terminal size={13} className="text-accent-lime" />
              <span>DEEP-LINK ?chat=open</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
