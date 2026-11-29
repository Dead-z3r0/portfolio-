import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ExternalLink,
  Copy,
  FileText,
  Terminal,
  Code2,
  FolderGit2,
  Trophy,
  Check,
  Sparkles,
} from 'lucide-react';
import { useCommandStore } from '../../stores/useCommandStore';
import { useChatStore } from '../../stores/useChatStore';
import { useThemeStore } from '../../stores/useThemeStore';
import { PORTFOLIO_DATA } from '../../data/content';
import { playSound } from '../../lib/utils';

export const CommandPalette: React.FC = () => {
  const { isOpen, close } = useCommandStore();
  const { setTheme } = useThemeStore();
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        useCommandStore.getState().toggle();
        playSound('switch');
      } else if (e.key === 'Escape' && isOpen) {
        close();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, close]);

  if (!isOpen) return null;

  const navigateTo = (selector: string) => {
    close();
    playSound('click');
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    playSound('success');
    setTimeout(() => {
      setCopied(false);
      close();
    }, 1200);
  };

  const openUrl = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
    close();
  };

  const actions = [
    // Sections
    {
      group: 'Jump to Section',
      items: [
        { label: 'Professional Experience', icon: <Code2 size={15} />, action: () => navigateTo('#experience') },
        { label: 'About & Academic Background', icon: <FileText size={15} />, action: () => navigateTo('#about') },
        { label: 'Featured Projects', icon: <FolderGit2 size={15} />, action: () => navigateTo('#projects') },
        { label: 'Competitive Programming Arena', icon: <Trophy size={15} />, action: () => navigateTo('#arena') },
        { label: 'Technical Skills Constellation', icon: <Terminal size={15} />, action: () => navigateTo('#skills') },
        { label: 'Get in Touch', icon: <Copy size={15} />, action: () => navigateTo('#contact') },
      ],
    },
    // Direct Projects
    {
      group: 'Deep-Dive Systems',
      items: [
        {
          label: 'NCD Allocation Engine (Atomic CAS)',
          icon: <ExternalLink size={15} />,
          action: () => openUrl('https://ncd-simulation.vercel.app/'),
        },
        {
          label: 'Zero-Trust AI Data Sanitizer (WebGPU)',
          icon: <ExternalLink size={15} />,
          action: () => openUrl('https://zero-trust-sanitizer.vercel.app/'),
        },
      ],
    },
    // Handles & Profiles
    {
      group: 'Platforms & Socials (SilverCrow)',
      items: [
        { label: 'Codeforces Profile (Expert)', icon: <Trophy size={15} />, action: () => openUrl(PORTFOLIO_DATA.socials.codeforces) },
        { label: 'LeetCode Profile (Knight)', icon: <Trophy size={15} />, action: () => openUrl(PORTFOLIO_DATA.socials.leetcode) },
        { label: 'GitHub Repository Profile (Dead-z3r0)', icon: <ExternalLink size={15} />, action: () => openUrl(PORTFOLIO_DATA.socials.github) },
        { label: 'LinkedIn Profile', icon: <ExternalLink size={15} />, action: () => openUrl(PORTFOLIO_DATA.socials.linkedin) },
        { label: 'Eolymp Blitz Round 27 Contest Author', icon: <ExternalLink size={15} />, action: () => openUrl(PORTFOLIO_DATA.socials.eolympContest) },
        { label: 'Meta Hacker Cup 2025 Certificate', icon: <ExternalLink size={15} />, action: () => openUrl(PORTFOLIO_DATA.socials.metaHackerCupCert) },
      ],
    },
    // Utilities
    {
      group: 'System Actions',
      items: [
        {
          label: 'Chat with Resume AI Assistant',
          icon: <Sparkles size={15} className="text-accent-lime" />,
          action: () => {
            close();
            useChatStore.getState().openChat();
          },
        },
        {
          label: 'Download Résumé (PDF)',
          icon: <FileText size={15} />,
          action: () => {
            const link = document.createElement('a');
            link.href = PORTFOLIO_DATA.personal.resumeUrl;
            link.download = 'Abhishek_Pandey_Resume.pdf';
            link.click();
            close();
          },
        },
        {
          label: copied ? 'Copied to Clipboard!' : `Copy Email (${PORTFOLIO_DATA.personal.email})`,
          icon: copied ? <Check size={15} className="text-emerald-600 dark:text-accent-lime" /> : <Copy size={15} />,
          action: copyEmail,
        },
        {
          label: 'Enable Retro CRT Phosphor Mode',
          icon: <Terminal size={15} />,
          action: () => {
            setTheme('crt');
            close();
          },
        },
        {
          label: 'Download Résumé PDF',
          icon: <FileText size={15} />,
          action: () => {
            window.open(PORTFOLIO_DATA.personal.resumeUrl, '_blank');
            close();
          },
        },
      ],
    },
  ];

  // Filter items based on query
  const filteredGroups = actions
    .map((grp) => ({
      ...grp,
      items: grp.items.filter((item) =>
        item.label.toLowerCase().includes(query.toLowerCase())
      ),
    }))
    .filter((grp) => grp.items.length > 0);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9500] flex items-start justify-center pt-24 p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
          className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          className="relative z-10 w-full max-w-xl bg-white dark:bg-[#0E1016] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden font-mono text-sm"
        >
          {/* Search bar input */}
          <div className="flex items-center gap-3 p-4 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#151821]">
            <Search size={18} className="text-emerald-600 dark:text-accent-lime shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command, project, or section..."
              className="w-full bg-transparent border-none outline-none text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 font-mono text-sm"
            />
            <kbd className="px-2 py-0.5 rounded bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-gray-400 text-xs">ESC</kbd>
          </div>

          {/* Action List */}
          <div className="max-h-80 overflow-y-auto p-3 space-y-4">
            {filteredGroups.length === 0 ? (
              <div className="text-center py-8 text-slate-500 dark:text-gray-500 text-xs">
                No commands matching "{query}"
              </div>
            ) : (
              filteredGroups.map((grp) => (
                <div key={grp.group} className="space-y-1">
                  <div className="text-[10px] text-slate-500 dark:text-gray-500 uppercase tracking-widest px-2.5 pb-1 font-bold">
                    {grp.group}
                  </div>
                  {grp.items.map((item) => (
                    <button
                      key={item.label}
                      onClick={item.action}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl text-left text-slate-700 dark:text-gray-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 text-xs">
                        <span className="text-slate-400 dark:text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-accent-lime transition-colors">
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 dark:text-gray-500 group-hover:text-slate-700 dark:group-hover:text-gray-300">
                        ⏎
                      </span>
                    </button>
                  ))}
                </div>
              ))
            )}
          </div>

          {/* Palette Footer */}
          <div className="p-3 bg-slate-50 dark:bg-[#151821] border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-[11px] text-slate-500 dark:text-gray-400">
            <span>Tip: type "sudo hire abhishek" for secret confetti</span>
            <span>SilverCrow Sys</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
