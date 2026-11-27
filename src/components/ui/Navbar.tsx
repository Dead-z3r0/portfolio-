import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, Volume2, VolumeX, Moon, Sun, Monitor, Menu, X } from 'lucide-react';
import { CrowLogo } from './CrowLogo';
import { useThemeStore } from '../../stores/useThemeStore';
import { useCommandStore } from '../../stores/useCommandStore';
import { useCursorStore } from '../../stores/useCursorStore';
import { playSound, TextScrambler } from '../../lib/utils';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'CP Arena', href: '#arena' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  const { theme, toggleTheme, soundEnabled, toggleSound } = useThemeStore();
  const { open: openCommand } = useCommandStore();
  const { setCursorType, resetCursor } = useCursorStore();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Add background once scrolled past hero top
      setIsScrolled(currentScrollY > 40);

      // Hide navbar when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY.current && currentScrollY > 200) {
        setIsHidden(true);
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
    const targetEl = document.querySelector(href);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex justify-center px-4 pt-4 md:pt-6 pointer-events-none ${
          isHidden ? '-translate-y-28 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <nav
          className={`pointer-events-auto flex items-center justify-between gap-4 px-4 md:px-6 py-2.5 rounded-full border transition-all duration-300 max-w-4xl w-full ${
            isScrolled
              ? 'bg-white/85 dark:bg-base-surface/80 backdrop-blur-xl border-slate-200 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)]'
              : 'bg-white/60 dark:bg-base-surface/40 backdrop-blur-md border-slate-200/60 dark:border-white/5'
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
              <span className="font-display font-bold text-sm tracking-tight text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-accent-lime transition-colors">
                Abhishek Pandey
              </span>
              <span className="font-mono text-[9px] text-slate-500 dark:text-gray-400 tracking-wider">
                // SILVCROW.DEV
              </span>
            </div>
          </a>

          {/* Center: Desktop Nav Links with Scramble */}
          <div className="hidden lg:flex items-center gap-1 font-mono text-xs">
            {NAV_ITEMS.map((item) => (
              <NavLinkItem
                key={item.label}
                item={item}
                onClick={(e) => handleNavClick(e, item.href)}
              />
            ))}
          </div>

          {/* Right: Quick Controls (Command, Sound, Theme, Menu) */}
          <div className="flex items-center gap-2">
            {/* Command Palette Trigger */}
            <button
              onClick={() => {
                playSound('click');
                openCommand();
              }}
              aria-label="Open Command Palette"
              className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-white/10 hover:border-emerald-500/40 dark:hover:border-accent-lime/40 transition-colors cursor-pointer"
            >
              <Search size={12} className="text-emerald-600 dark:text-accent-lime" />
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
              className="p-1.5 rounded-full text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/5 transition-colors cursor-pointer"
            >
              {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} className="opacity-40" />}
            </button>

            {/* Theme Toggle (Dark / Light / CRT Indicator) */}
            <button
              onClick={() => {
                playSound('switch');
                toggleTheme();
              }}
              aria-label="Toggle Visual Theme"
              title={`Active Theme: ${theme}`}
              className="p-1.5 rounded-full text-slate-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-accent-lime bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/5 transition-colors cursor-pointer"
            >
              {theme === 'crt' ? (
                <Monitor size={15} className="text-green-400" />
              ) : theme === 'dark' ? (
                <Sun size={15} />
              ) : (
                <Moon size={15} />
              )}
            </button>

            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="lg:hidden p-1.5 rounded-full text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 cursor-pointer"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden fixed inset-x-4 top-20 z-40 bg-white/95 dark:bg-base-surface/95 backdrop-blur-2xl border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-4 font-mono text-sm"
        >
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="flex items-center justify-between py-2 text-slate-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-accent-lime border-b border-slate-100 dark:border-white/5"
            >
              <span>{item.label}</span>
              <span className="text-xs text-slate-400 dark:text-gray-500 font-mono">0{idx + 1}</span>
            </a>
          ))}
          <div className="pt-2 flex items-center justify-between text-xs text-slate-500 dark:text-gray-400">
            <span>Terminal cmd</span>
            <span className="text-emerald-600 dark:text-accent-lime font-bold">Press ⌘K</span>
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
      className="px-3 py-1.5 rounded-full text-slate-700 dark:text-gray-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all duration-150 select-none"
    >
      <span ref={textRef}>{item.label}</span>
    </a>
  );
};
