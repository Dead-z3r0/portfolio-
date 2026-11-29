import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Volume2, VolumeX, Menu, X, ArrowUpRight, Cpu, ShieldCheck, Database, Sparkles } from 'lucide-react';
import { CrowLogo } from './CrowLogo';
import { useThemeStore } from '../../stores/useThemeStore';
import { useCommandStore } from '../../stores/useCommandStore';
import { useChatStore } from '../../stores/useChatStore';
import { useCursorStore } from '../../stores/useCursorStore';
import { useModalStore } from '../../stores/useModalStore';
import { PORTFOLIO_DATA } from '../../data/content';
import { playSound, TextScrambler } from '../../lib/utils';
import { MOTION_EASINGS } from '../../lib/motion';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Experience', href: '#experience' },
  { label: 'Resume AI', href: '#ai-chat' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'CP Arena', href: '#arena' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [workDropdownOpen, setWorkDropdownOpen] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrollY = useRef(0);

  const { soundEnabled, toggleSound } = useThemeStore();
  const { open: openCommand } = useCommandStore();
  const { openProject } = useModalStore();
  const { setCursorType, resetCursor } = useCursorStore();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 40);

      if (currentScrollY > lastScrollY.current && currentScrollY > 200) {
        setIsHidden(true);
        setWorkDropdownOpen(false);
      } else {
        setIsHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    playSound('click');
    setMobileMenuOpen(false);
    setWorkDropdownOpen(false);
    const targetEl = document.querySelector(href);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWorkMouseEnter = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setWorkDropdownOpen(true);
  };

  const handleWorkMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setWorkDropdownOpen(false);
    }, 200);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex flex-col items-center px-4 pt-4 md:pt-6 pointer-events-none ${
          isHidden ? '-translate-y-28 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <nav
          className={`pointer-events-auto flex items-center justify-between gap-4 px-4 md:px-6 py-2.5 rounded-full border transition-all duration-300 max-w-4xl w-full relative ${
            isScrolled
              ? 'bg-[#0E1016]/85 backdrop-blur-xl border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]'
              : 'bg-[#0E1016]/40 backdrop-blur-md border-white/5'
          }`}
        >
          {/* Left: Brand Logo & Title */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onMouseEnter={() => setCursorType('crow')}
            onMouseLeave={resetCursor}
            className="flex items-center gap-2.5 group select-none"
          >
            <CrowLogo size={28} />
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm tracking-tight text-white group-hover:text-accent-lime transition-colors">
                Abhishek Pandey
              </span>
              <span className="font-mono text-[9px] text-gray-400 tracking-wider">
                // SILVCROW.DEV
              </span>
            </div>
          </a>

          {/* Center: Desktop Nav Links with Work Mega Dropdown */}
          <div className="hidden lg:flex items-center gap-1 font-mono text-xs">
            {NAV_ITEMS.map((item) => {
              if (item.label === 'Work') {
                return (
                  <div
                    key={item.label}
                    onMouseEnter={handleWorkMouseEnter}
                    onMouseLeave={handleWorkMouseLeave}
                    className="relative"
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="px-3.5 py-1.5 rounded-full text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-150 select-none flex items-center gap-1"
                    >
                      <span>Work</span>
                      <span className="text-[9px] text-accent-lime">▼</span>
                    </a>
                  </div>
                );
              }

              return (
                <NavLinkItem
                  key={item.label}
                  item={item}
                  onClick={(e) => handleNavClick(e, item.href)}
                />
              );
            })}
          </div>

          {/* Right: Quick Controls (Chat, Command, Sound, Mobile Menu) */}
          <div className="flex items-center gap-2">
            {/* AI Resume Chat Trigger */}
            <button
              onClick={() => {
                playSound('switch');
                useChatStore.getState().openChat();
              }}
              aria-label="Open AI Resume Assistant"
              title="Chat with Abhishek's Resume AI"
              className="hidden sm:flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-accent-lime/10 hover:bg-accent-lime/20 text-accent-lime border border-accent-lime/30 transition-colors cursor-pointer"
            >
              <Sparkles size={12} />
              <span>AI Chat</span>
            </button>

            {/* Command Palette Trigger */}
            <button
              onClick={() => {
                playSound('click');
                openCommand();
              }}
              aria-label="Open Command Palette"
              className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 hover:border-accent-lime/40 transition-colors cursor-pointer"
            >
              <Search size={12} className="text-accent-lime" />
              <span className="hidden sm:inline">⌘K</span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={() => {
                toggleSound();
                playSound('switch');
              }}
              aria-label="Toggle Sound Effects"
              title="Toggle Audio Feedback"
              className="p-1.5 rounded-full text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 transition-colors cursor-pointer"
            >
              {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} className="opacity-40" />}
            </button>

            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="lg:hidden p-1.5 rounded-full text-gray-300 hover:text-white bg-white/5 border border-white/10 cursor-pointer"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {/* Mega-Style Work Dropdown */}
        <AnimatePresence>
          {workDropdownOpen && (
            <motion.div
              onMouseEnter={handleWorkMouseEnter}
              onMouseLeave={handleWorkMouseLeave}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.28, ease: MOTION_EASINGS.easeOutExpo }}
              className="pointer-events-auto mt-2 w-full max-w-xl rounded-2xl bg-[#0E1016]/95 backdrop-blur-2xl border border-white/10 p-4 shadow-2xl shadow-black/80 font-mono text-xs"
            >
              <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/5 text-[11px] text-gray-500 font-semibold px-2">
                <span>FEATURED ARCHITECTURES</span>
                <span className="text-accent-lime">3 CASE STUDIES</span>
              </div>

              <div className="space-y-1.5">
                {PORTFOLIO_DATA.projects.map((proj, idx) => {
                  const icons = [
                    <Cpu size={16} className="text-sky-400" />,
                    <ShieldCheck size={16} className="text-purple-400" />,
                    <Database size={16} className="text-accent-lime" />,
                  ];

                  return (
                    <motion.div
                      key={proj.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: idx * 0.04, // 40ms staggered item entry
                        ease: MOTION_EASINGS.easeOutExpo,
                      }}
                      onClick={() => {
                        playSound('click');
                        setWorkDropdownOpen(false);
                        openProject(proj);
                      }}
                      className="group flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 hover:border-white/15 cursor-pointer transition-all duration-200 select-none"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center shrink-0">
                          {icons[idx]}
                        </div>
                        <div>
                          <div className="text-white font-display font-bold text-sm group-hover:text-accent-lime transition-colors">
                            {proj.title}
                          </div>
                          <div className="text-[11px] text-gray-400 truncate max-w-[320px]">
                            {proj.category} · {proj.metrics[0].label}: {proj.metrics[0].value}
                          </div>
                        </div>
                      </div>

                      <ArrowUpRight
                        size={15}
                        className="text-gray-500 group-hover:text-accent-lime group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      />
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-500 px-2">
                <span>Interactive live simulations included</span>
                <a
                  href="#projects"
                  onClick={(e) => handleNavClick(e, '#projects')}
                  className="text-sky-400 hover:text-white transition-colors"
                >
                  View all in section ↓
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden fixed inset-x-4 top-20 z-40 bg-[#0E1016]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-4 font-mono text-sm"
        >
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="flex items-center justify-between py-2 text-gray-300 hover:text-accent-lime border-b border-white/5"
            >
              <span>{item.label}</span>
              <span className="text-xs text-gray-500 font-mono">0{idx + 1}</span>
            </a>
          ))}
          <div className="pt-2 flex items-center justify-between text-xs text-gray-400">
            <span>Terminal cmd</span>
            <span className="text-accent-lime font-bold">Press ⌘K</span>
          </div>
        </motion.div>
      )}
    </>
  );
};

// Nav Link with Text Scramble Effect on Hover
const NavLinkItem: React.FC<{
  item: NavItem;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}> = ({ item, onClick }) => {
  const textRef = useRef<HTMLSpanElement>(null);
  const scramblerRef = useRef<TextScrambler | null>(null);

  useEffect(() => {
    if (textRef.current) {
      scramblerRef.current = new TextScrambler(textRef.current);
    }
  }, []);

  const handleMouseEnter = () => {
    playSound('hover');
    if (scramblerRef.current) {
      scramblerRef.current.setText(item.label);
    }
  };

  return (
    <a
      href={item.href}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      className="px-3 py-1.5 rounded-full text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-150 select-none"
    >
      <span ref={textRef}>{item.label}</span>
    </a>
  );
};
