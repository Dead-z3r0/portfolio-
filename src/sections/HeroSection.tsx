import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, FileText, ArrowRight, Activity, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/content';
import { Button } from '../components/ui/Button';
import { playSound } from '../lib/utils';

export const HeroSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [typewriterIndex, setTypewriterIndex] = useState(0);

  // Typewriter rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setTypewriterIndex((prev) => (prev + 1) % PORTFOLIO_DATA.personal.typewriterLines.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  // WebGL / Canvas interactive particle simulation ("data packets converging on a system")
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle pool representing concurrent data packets
    const particleCount = Math.min(80, Math.floor(width / 15));
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      colorDark: string;
      colorLight: string;
    }> = [];

    const colorsDark = ['#38BDF8', '#818CF8', '#C6FF3D', '#E0E7FF'];
    const colorsLight = ['#0284C7', '#6366F1', '#059669', '#334155'];

    for (let i = 0; i < particleCount; i++) {
      const idx = Math.floor(Math.random() * colorsDark.length);
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.25,
        colorDark: colorsDark[idx],
        colorLight: colorsLight[idx],
      });
    }

    // Cursor position tracker
    let mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };
    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.classList.contains('light');

      // Render subtle background grid
      ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.04)' : 'rgba(255, 255, 255, 0.015)';
      ctx.lineWidth = 1;
      const gridSize = 48;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update & render particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Bounce on boundaries
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // React gently to cursor: converge toward cursor or deflect
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 180 && dist > 10) {
          const force = (180 - dist) / 180;
          p.x += (dx / dist) * force * 1.5;
          p.y += (dy / dist) * force * 1.5;
        }

        const activeColor = isLight ? p.colorLight : p.colorDark;

        // Draw particle dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = activeColor;
        ctx.globalAlpha = isLight ? p.alpha * 0.7 : p.alpha;
        ctx.fill();

        // Draw packet mesh lines between near neighbors
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist2 = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist2 < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = activeColor;
            ctx.globalAlpha = (1 - dist2 / 110) * (isLight ? 0.12 : 0.15);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1.0;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToWork = () => {
    playSound('click');
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center px-4 md:px-8 pt-28 pb-16 overflow-hidden">
      {/* Background Interactive Data-Packet Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Radial glow spotlight behind text */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-sky-500/10 via-indigo-500/10 to-transparent blur-[120px] pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto w-full">
        {/* Live Status Chip */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-100/90 dark:bg-white/[0.03] border border-slate-300 dark:border-white/10 mb-8 backdrop-blur-sm shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 dark:bg-accent-lime opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-accent-lime" />
          </span>
          <span className="font-mono text-xs text-slate-700 dark:text-gray-300">
            Currently: <span className="text-slate-900 dark:text-white font-semibold">{PORTFOLIO_DATA.personal.status}</span>
          </span>
        </div>

        {/* Eyebrow Label */}
        <div className="font-mono text-xs tracking-widest text-emerald-700 dark:text-accent-lime uppercase mb-4 flex items-center gap-2 font-semibold">
          <Terminal size={14} />
          <span>{PORTFOLIO_DATA.personal.roleEyebrow}</span>
        </div>

        {/* Giant Editorial Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-slate-900 dark:text-white leading-[1.05] mb-6">
          I build <span className="gradient-silver-blue">fast systems</span> and think in{' '}
          <span className="text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-accent-lime transition-colors">algorithms.</span>
        </h1>

        {/* Subline */}
        <p className="text-lg md:text-xl text-slate-600 dark:text-gray-300 max-w-3xl font-light leading-relaxed mb-8">
          {PORTFOLIO_DATA.personal.subline}
        </p>

        {/* Rotating Typewriter Line */}
        <div className="flex items-center gap-2 font-mono text-xs md:text-sm text-slate-500 dark:text-gray-400 mb-10 h-6">
          <Activity size={15} className="text-sky-600 dark:text-sky-400 shrink-0" />
          <span className="text-slate-400 dark:text-gray-500">//</span>
          <span className="text-slate-800 dark:text-gray-200 font-medium transition-all duration-300">
            {PORTFOLIO_DATA.personal.typewriterLines[typewriterIndex]}
          </span>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-4">
          <Button
            size="lg"
            variant="primary"
            onClick={scrollToWork}
            icon={<ArrowRight size={16} />}
          >
            View My Work
          </Button>

          <a
            href={PORTFOLIO_DATA.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button size="lg" variant="ghost" icon={<FileText size={16} />}>
              Download Résumé
            </Button>
          </a>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <div className="relative z-10 max-w-5xl mx-auto w-full mt-16 pt-6 flex items-center justify-between border-t border-slate-200 dark:border-white/5 text-slate-500 dark:text-gray-500 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-accent-lime" />
          <span>LATENCY: 0.12ms</span>
          <span className="hidden sm:inline text-slate-300 dark:text-gray-600">|</span>
          <span className="hidden sm:inline">IIIT VADODARA '28</span>
        </div>

        <button
          onClick={scrollToWork}
          className="flex items-center gap-1.5 text-slate-600 dark:text-gray-400 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={14} className="animate-bounce" />
        </button>
      </div>
    </section>
  );
};
