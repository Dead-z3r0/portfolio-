import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Cpu, Shield, Trophy } from 'lucide-react';
import { useReducedMotion, MOTION_EASINGS } from '../../lib/motion';
import { playSound } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';

interface CapabilityItem {
  number: string;
  verb: string;
  title: string;
  summary: string;
  tags: string[];
  illustration: React.ReactNode;
}

export const WhatIDoList: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  const CAPABILITIES: CapabilityItem[] = [
    {
      number: '01',
      verb: 'Build',
      title: 'High-concurrency matching engines & lock-free state machines.',
      summary:
        'Engineered atomic Compare-And-Swap (CAS) inventory architectures neutralizing network jitter with nanosecond rate limiting and zero double-allocation drift.',
      tags: ['C/C++', 'Concurrency', 'CAS Atomics', 'Event Loops'],
      illustration: (
        <div className="w-full h-full p-8 flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between text-xs border-b border-white/10 pb-3">
            <span className="text-accent-lime font-bold">// CAS PROTOCOL</span>
            <span className="text-gray-400">STATUS: LOCKED-IN</span>
          </div>
          <div className="space-y-4 my-auto">
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Input Arrival Jitter</div>
                <div className="text-base text-white font-bold">25ms Normalization Window</div>
              </div>
              <Cpu size={24} className="text-accent-lime" />
            </div>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <div>
                <div className="text-[10px] text-gray-500 uppercase">State Invariant Check</div>
                <div className="text-base text-emerald-400 font-bold">0.00% Over-Allocation</div>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-accent-lime animate-ping" />
            </div>
          </div>
          <div className="text-[11px] text-gray-500 flex justify-between pt-3 border-t border-white/10">
            <span>Throughput: 10,000 req/s</span>
            <span className="text-sky-400 font-bold">SHA-256 Ledger: VERIFIED</span>
          </div>
        </div>
      ),
    },
    {
      number: '02',
      verb: 'Scale',
      title: 'Distributed database WAL & non-blocking execution pipelines.',
      summary:
        'Architected SQLite Write-Ahead Logging (WAL) and sharded MongoDB Atlas query paths sustaining sub-200ms latency across 50+ simultaneous clients.',
      tags: ['SQLite WAL', 'MongoDB Atlas', 'Distributed Locks', 'Microservices'],
      illustration: (
        <div className="w-full h-full p-8 flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between text-xs border-b border-white/10 pb-3">
            <span className="text-sky-400 font-bold">// STORAGE ENGINE</span>
            <span className="text-gray-400">IOPS: MAX OPTIMIZED</span>
          </div>
          <div className="space-y-3 my-auto">
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-sky-400 w-3/4 rounded-full" />
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
                <span className="text-gray-500 text-[10px] block">PARALLEL READS</span>
                <span className="text-white font-bold">Lock-Free WAL</span>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
                <span className="text-gray-500 text-[10px] block">COMMIT PENALTY</span>
                <span className="text-emerald-400 font-bold">0.0ms Sequential</span>
              </div>
            </div>
          </div>
          <div className="text-[11px] text-gray-500 flex justify-between pt-3 border-t border-white/10">
            <span>Uptime: 100.0%</span>
            <span className="text-accent-lime font-bold">Downtime Delta: -40%</span>
          </div>
        </div>
      ),
    },
    {
      number: '03',
      verb: 'Secure',
      title: 'Zero-trust on-device client DLP & local hardware AI.',
      summary:
        'Deployed in-browser Hugging Face BERT NER transformers via WebGPU hardware shaders and Web Workers—zero bytes transmitted to external clouds.',
      tags: ['WebGPU', 'Client DLP', 'Hugging Face', 'Web Workers'],
      illustration: (
        <div className="w-full h-full p-8 flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between text-xs border-b border-white/10 pb-3">
            <span className="text-purple-400 font-bold">// PRIVACY PERIMETER</span>
            <span className="text-emerald-400">100% OFFLINE</span>
          </div>
          <div className="p-5 rounded-xl bg-purple-500/5 border border-purple-500/20 my-auto space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Shield size={18} className="text-purple-400" />
              <span>AIRPLANE-MODE VERIFIED</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              Tensors computed strictly in GPU local memory buffer. Zero telemetry.
            </p>
          </div>
          <div className="text-[11px] text-gray-500 flex justify-between pt-3 border-t border-white/10">
            <span>Frame Target: 60 FPS Locked</span>
            <span className="text-accent-lime font-bold">Cloud Egress: 0 Bytes</span>
          </div>
        </div>
      ),
    },
    {
      number: '04',
      verb: 'Evaluate',
      title: 'Enterprise LLM evaluation suites & hallucination guardrails.',
      summary:
        'Constructed rigorous benchmarking suites for enterprise LLM outputs, validating chain-of-thought fidelity, grounding metrics, and few-shot reliability.',
      tags: ['LLM Eval', 'Prompt Optimization', 'Benchmark Datasets', 'RAG'],
      illustration: (
        <div className="w-full h-full p-8 flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between text-xs border-b border-white/10 pb-3">
            <span className="text-amber-400 font-bold">// EVAL RADAR</span>
            <span className="text-gray-400">FIDELITY: 99.4%</span>
          </div>
          <div className="space-y-3 my-auto">
            <div className="flex justify-between text-xs text-gray-300">
              <span>Hallucination Rejection</span>
              <span className="text-accent-lime font-bold">99.4%</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-accent-lime w-[99.4%]" />
            </div>
            <div className="flex justify-between text-xs text-gray-300">
              <span>Contextual Grounding</span>
              <span className="text-sky-400 font-bold">98.8%</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-sky-400 w-[98.8%]" />
            </div>
          </div>
          <div className="text-[11px] text-gray-500 flex justify-between pt-3 border-t border-white/10">
            <span>Chain-of-Thought Audited</span>
            <span className="text-emerald-400 font-bold">Zero Syntax Drift</span>
          </div>
        </div>
      ),
    },
    {
      number: '05',
      verb: 'Teach',
      title: 'Full-stack education platforms & DSA cohort mentorship.',
      summary:
        'Engineered responsive education platforms and mentored 50+ students through graphs, dynamic programming heuristics, and competitive strategies.',
      tags: ['DSA Mentoring', 'Full Stack', 'Cohort Instruction', 'Algorithm Design'],
      illustration: (
        <div className="w-full h-full p-8 flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between text-xs border-b border-white/10 pb-3">
            <span className="text-emerald-400 font-bold">// MENTORSHIP SUITE</span>
            <span className="text-gray-400">STUDENTS: 50+</span>
          </div>
          <div className="grid grid-cols-2 gap-3 my-auto text-xs">
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
              <span className="text-gray-500 text-[10px] block">ENGINEERS MENTORED</span>
              <span className="text-2xl font-bold text-white">50+</span>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
              <span className="text-gray-500 text-[10px] block">SYLLABUS PROBLEMS</span>
              <span className="text-2xl font-bold text-accent-lime">150+</span>
            </div>
          </div>
          <div className="text-[11px] text-gray-500 flex justify-between pt-3 border-t border-white/10">
            <span>Platform: Coding Gurukul</span>
            <span className="text-sky-400 font-bold">Interview Pass Rate: High</span>
          </div>
        </div>
      ),
    },
    {
      number: '06',
      verb: 'Compete',
      title: 'International contest authoring & competitive leaderboard ranks.',
      summary:
        'Codeforces Expert (Top 2.8% global peak), LeetCode Knight, and international problem author for 250+ global competitors on Eolymp.',
      tags: ['Codeforces Expert', 'LeetCode Knight', 'Problem Author', 'AIR 7'],
      illustration: (
        <div className="w-full h-full p-8 flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between text-xs border-b border-white/10 pb-3">
            <span className="text-accent-lime font-bold">// ARENA TELEMETRY</span>
            <span className="text-white">TOP 2.8%</span>
          </div>
          <div className="space-y-3 my-auto">
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-500 uppercase block">Codeforces Peak</span>
                <span className="text-xl text-sky-400 font-bold">1680 Expert</span>
              </div>
              <Trophy size={22} className="text-accent-lime" />
            </div>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-500 uppercase block">Problem Author</span>
                <span className="text-base text-white font-bold">Eolymp Blitz 27</span>
              </div>
              <span className="text-xs text-accent-lime font-mono font-bold">250+ coders</span>
            </div>
          </div>
          <div className="text-[11px] text-gray-500 flex justify-between pt-3 border-t border-white/10">
            <span>Collegiate Rank: AIR 7 CODEWARS</span>
            <span className="text-emerald-400 font-bold">HackIIITV Champion</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="what-i-do" className="py-24 px-4 md:px-8 max-w-7xl mx-auto relative z-10">
      <SectionHeading
        index="02"
        label="CORE CAPABILITIES"
        title="What I do: engineering at extreme boundaries."
        subtitle="Six disciplines spanning high-throughput concurrency, mathematical problem setting, and client-side hardware AI."
      />

      {/* Main Grid: Left 6 Rows, Right Reactive Visual Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center mt-10">
        {/* Left: 6 Numbered Rows with Expanding Hover & Drawing 1px Dividers */}
        <div className="lg:col-span-7 space-y-0">
          {CAPABILITIES.map((cap, idx) => {
            const isActive = activeIdx === idx;

            return (
              <div key={cap.number} className="relative">
                {/* 1px Thin Divider Line that Draws on Scroll */}
                <motion.div
                  initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.9, delay: idx * 0.08, ease: MOTION_EASINGS.easeOutExpo }}
                  className="w-full h-[1px] bg-white/10 origin-left"
                />

                {/* Expandable Row */}
                <div
                  onMouseEnter={() => {
                    setActiveIdx(idx);
                    playSound('hover');
                  }}
                  className={`group cursor-pointer select-none transition-all duration-300 flex items-start gap-5 ${
                    isActive ? 'py-7 md:py-8' : 'py-5 md:py-6'
                  }`}
                  data-cursor="EXPAND"
                >
                  {/* Number Badge */}
                  <span
                    className={`font-mono text-sm md:text-base font-bold transition-colors shrink-0 mt-0.5 ${
                      isActive ? 'text-accent-lime' : 'text-gray-500 group-hover:text-gray-300'
                    }`}
                  >
                    {cap.number}
                  </span>

                  {/* Row Body */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 mb-1">
                      <h3
                        className={`text-xl md:text-2xl font-display font-bold transition-colors flex items-center gap-2 ${
                          isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'
                        }`}
                      >
                        <span className="text-accent-lime font-mono">{cap.verb}</span>
                        <span className="text-gray-600">//</span>
                        <span className="truncate">{cap.title.split(' & ')[0]}</span>
                      </h3>

                      {/* Sliding Arrow on Hover */}
                      <motion.div
                        animate={{
                          x: isActive ? 0 : -8,
                          opacity: isActive ? 1 : 0.2,
                        }}
                        transition={{ duration: 0.35, ease: MOTION_EASINGS.easeOutExpo }}
                        className="shrink-0"
                      >
                        <ArrowUpRight
                          size={18}
                          className={`transition-colors ${
                            isActive ? 'text-accent-lime' : 'text-gray-500'
                          }`}
                        />
                      </motion.div>
                    </div>

                    {/* Summary Description */}
                    <p
                      className={`text-xs md:text-sm font-light leading-relaxed transition-all duration-300 ${
                        isActive
                          ? 'text-gray-300 max-h-24 opacity-100 mt-2'
                          : 'text-gray-500 max-h-0 md:max-h-12 overflow-hidden opacity-60 group-hover:opacity-100'
                      }`}
                    >
                      {cap.summary}
                    </p>

                    {/* Tags */}
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-wrap gap-1.5 mt-3 pt-2"
                      >
                        {cap.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] border border-white/10 text-gray-400"
                          >
                            #{tag}
                          </span>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Final Bottom Divider */}
          <motion.div
            initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, delay: 0.5, ease: MOTION_EASINGS.easeOutExpo }}
            className="w-full h-[1px] bg-white/10 origin-left"
          />
        </div>

        {/* Right: Sticky Visual Panel that Cross-Fades to Matching Mini Illustration */}
        <div className="lg:col-span-5 h-[380px] md:h-[420px] rounded-2xl bg-[#0E1016] border border-white/10 relative overflow-hidden shadow-2xl">
          {/* Subtle Cyber Grid */}
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#38bdf8_1px,transparent_1px),linear-gradient(to_bottom,#38bdf8_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

          {/* Active Illustration Crossfade */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.45, ease: MOTION_EASINGS.easeOutExpo }}
              className="w-full h-full"
            >
              {CAPABILITIES[activeIdx].illustration}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
