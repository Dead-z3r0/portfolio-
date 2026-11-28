import React, { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Phone,
  Copy,
  Check,
  Send,
  ArrowUp,
  Github,
  Linkedin,
  Trophy,
  ExternalLink,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/content';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { MagneticButton } from '../components/ui/MagneticButton';
import { CrowLogo } from '../components/ui/CrowLogo';
import { playSound } from '../lib/utils';
import { useReducedMotion } from '../lib/motion';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [istTime, setIstTime] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Closing CTA mouse tracking for soft radial glow
  const ctaRef = useRef<HTMLDivElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 300, y: 150 });
  const prefersReduced = useReducedMotion();

  // Live IST Clock (UTC +5:30)
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setIstTime(new Intl.DateTimeFormat([], options).format(new Date()) + ' IST (UTC+5:30)');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCtaMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ctaRef.current) return;
    const rect = ctaRef.current.getBoundingClientRect();
    setGlowPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopiedEmail(true);
    playSound('success');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.phone);
    setCopiedPhone(true);
    playSound('success');
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    playSound('click');
    setIsSending(true);

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Hello Abhishek,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\n— Sent via abhishekpandey.dev`
    );

    setTimeout(() => {
      setIsSending(false);
      setFormSubmitted(true);
      playSound('success');
      window.open(`mailto:${PORTFOLIO_DATA.personal.email}?subject=${subject}&body=${body}`, '_blank');
      setFormData({ name: '', email: '', message: '' });
    }, 600);
  };

  const scrollToTransmission = () => {
    playSound('click');
    const el = document.getElementById('transmission-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    playSound('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="pt-20 pb-12 px-4 md:px-8 max-w-7xl mx-auto relative z-10">
      {/* Requirement 8: Huge Closing CTA Banner with Soft Cursor Radial Glow */}
      <div
        ref={ctaRef}
        onMouseMove={handleCtaMouseMove}
        className="relative rounded-3xl p-10 sm:p-16 lg:p-20 bg-[#0E1016] border border-white/10 mb-20 overflow-hidden shadow-2xl select-none text-center"
      >
        {/* Soft Radial Glow that follows cursor */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(650px circle at ${glowPos.x}px ${glowPos.y}px, rgba(198, 255, 61, 0.08), transparent 70%)`,
          }}
        />

        {/* Subtle Cyber Grid */}
        <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(to_right,#38bdf8_1px,transparent_1px),linear-gradient(to_bottom,#38bdf8_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent-lime font-bold">
            <span className="w-2 h-2 rounded-full bg-accent-lime animate-pulse" />
            <span>OPEN FOR HIGH-IMPACT COLLABORATION</span>
          </div>

          {/* Huge Headline */}
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black tracking-tight text-white leading-[1.05]">
            Bring me your <span className="text-accent-lime">hardest</span> system.
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
            Quantitative modeling, extreme concurrency architectures, local WebGPU AI pipelines, and competitive algorithmic problem design.
          </p>

          {/* Magnetic CTA Button */}
          <div className="pt-4 flex justify-center">
            <MagneticButton strength={0.35}>
              <Button
                size="lg"
                variant="primary"
                onClick={scrollToTransmission}
                icon={<ArrowRight size={18} />}
              >
                Initiate Transmission
              </Button>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Main Transmission Form & Direct Channels Grid */}
      <div id="transmission-form" className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        {/* Left Column: Direct Contact Info & Socials */}
        <div className="lg:col-span-6 space-y-8">
          <SectionHeading
            index="08"
            label="DIRECT CHANNELS"
            title="Fast dispatch & verified links."
            subtitle="Send encrypted signal directly to my inbox or phone, or connect across verified competitive and code registries."
          />

          {/* Email Quick Action Card */}
          <div className="p-6 rounded-2xl bg-[#0E1016] border border-white/10 shadow-sm space-y-3">
            <div className="text-xs font-mono text-gray-500 uppercase font-semibold">
              Direct Inquiries
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                className="text-lg md:text-xl font-mono text-white hover:text-accent-lime transition-colors flex items-center gap-2 font-medium"
              >
                <Mail size={18} className="text-sky-400" />
                <span>{PORTFOLIO_DATA.personal.email}</span>
              </a>

              <Button
                size="sm"
                variant="ghost"
                onClick={handleCopyEmail}
                icon={copiedEmail ? <Check size={14} className="text-accent-lime" /> : <Copy size={14} />}
              >
                {copiedEmail ? 'Copied' : 'Copy'}
              </Button>
            </div>
          </div>

          {/* Phone Quick Action Card */}
          <div className="p-6 rounded-2xl bg-[#0E1016] border border-white/10 shadow-sm space-y-3">
            <div className="text-xs font-mono text-gray-500 uppercase font-semibold">
              Telephone / WhatsApp
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={`tel:${PORTFOLIO_DATA.personal.phone.replace(/\s+/g, '')}`}
                className="text-lg md:text-xl font-mono text-white hover:text-accent-lime transition-colors flex items-center gap-2 font-medium"
              >
                <Phone size={18} className="text-emerald-400" />
                <span>{PORTFOLIO_DATA.personal.phone}</span>
              </a>

              <Button
                size="sm"
                variant="ghost"
                onClick={handleCopyPhone}
                icon={copiedPhone ? <Check size={14} className="text-accent-lime" /> : <Copy size={14} />}
              >
                {copiedPhone ? 'Copied' : 'Copy'}
              </Button>
            </div>
          </div>

          {/* Social Profiles Grid */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-gray-500 uppercase font-semibold">
              Algorithmic Profiles & Network
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <a
                href={PORTFOLIO_DATA.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/[0.02] hover:bg-white/[0.06] rounded-xl border border-white/5 hover:border-white/20 transition-all font-mono text-xs flex items-center gap-2 text-gray-300 hover:text-white font-medium"
              >
                <Linkedin size={15} className="text-blue-400 shrink-0" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PORTFOLIO_DATA.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/[0.02] hover:bg-white/[0.06] rounded-xl border border-white/5 hover:border-white/20 transition-all font-mono text-xs flex items-center gap-2 text-gray-300 hover:text-white font-medium"
              >
                <Github size={15} className="text-gray-300 shrink-0" />
                <span>GitHub</span>
              </a>

              <a
                href={PORTFOLIO_DATA.socials.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/[0.02] hover:bg-white/[0.06] rounded-xl border border-white/5 hover:border-white/20 transition-all font-mono text-xs flex items-center gap-2 text-gray-300 hover:text-white font-medium"
              >
                <Trophy size={15} className="text-sky-400 shrink-0" />
                <span>Codeforces</span>
              </a>

              <a
                href={PORTFOLIO_DATA.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/[0.02] hover:bg-white/[0.06] rounded-xl border border-white/5 hover:border-white/20 transition-all font-mono text-xs flex items-center gap-2 text-gray-300 hover:text-white font-medium"
              >
                <ExternalLink size={15} className="text-amber-400 shrink-0" />
                <span>LeetCode</span>
              </a>

              <a
                href={PORTFOLIO_DATA.socials.codechef}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/[0.02] hover:bg-white/[0.06] rounded-xl border border-white/5 hover:border-white/20 transition-all font-mono text-xs flex items-center gap-2 text-gray-300 hover:text-white font-medium"
              >
                <ExternalLink size={15} className="text-purple-400 shrink-0" />
                <span>CodeChef</span>
              </a>

              <a
                href={PORTFOLIO_DATA.socials.eolymp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/[0.02] hover:bg-white/[0.06] rounded-xl border border-white/5 hover:border-white/20 transition-all font-mono text-xs flex items-center gap-2 text-gray-300 hover:text-white font-medium"
              >
                <ExternalLink size={15} className="text-emerald-400 shrink-0" />
                <span>Eolymp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Transmission Form */}
        <div className="lg:col-span-6">
          <div className="p-8 md:p-10 rounded-2xl bg-[#0E1016] border border-white/10 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/5">
              <span className="font-mono text-xs text-accent-lime font-bold">
                // TRANSMISSION_FORM
              </span>
              <span className="font-mono text-[10px] text-gray-500 uppercase">
                ENCRYPTED_ENDPOINT
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-xs text-gray-400 mb-1.5 font-medium">
                  YOUR NAME / ORGANIZATION *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Abhishek Pandey, QuantCore"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white font-mono text-sm placeholder:text-gray-500 focus:outline-none focus:border-accent-lime/60 transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-gray-400 mb-1.5 font-medium">
                  YOUR EMAIL ADDRESS *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. ap7458725@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white font-mono text-sm placeholder:text-gray-500 focus:outline-none focus:border-accent-lime/60 transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-gray-400 mb-1.5 font-medium">
                  MESSAGE / PROJECT SCOPE *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Discuss an internship role, algorithmic project, or architecture review..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white font-mono text-sm placeholder:text-gray-600 focus:outline-none focus:border-accent-lime/60 transition-colors resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                variant="primary"
                className="w-full justify-center"
                icon={<Send size={16} />}
              >
                {isSending ? 'Dispatching Transmission...' : 'Transmit Message'}
              </Button>

              {formSubmitted && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-accent-lime font-mono text-xs flex items-center gap-2">
                  <Check size={14} />
                  <span>Transmission drafted! Routing to Abhishek's verified email.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <CrowLogo size={20} />
          <span>© 2026 Abhishek Pandey · All rights reserved</span>
        </div>

        {/* Live IST clock */}
        <div className="flex items-center gap-2 text-gray-400">
          <Clock size={13} className="text-accent-lime" />
          <span>{istTime || 'Kolkata, IN (UTC+5:30)'}</span>
        </div>

        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp size={13} />
        </button>
      </div>
    </footer>
  );
};
