import React, { useState, useEffect } from 'react';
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
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/content';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { CrowLogo } from '../components/ui/CrowLogo';
import { playSound } from '../lib/utils';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [istTime, setIstTime] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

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
      // Directly routes transmission to Abhishek's email
      window.open(`mailto:${PORTFOLIO_DATA.personal.email}?subject=${subject}&body=${body}`, '_blank');
      setFormData({ name: '', email: '', message: '' });
    }, 600);
  };

  const scrollToTop = () => {
    playSound('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="pt-24 pb-12 px-4 md:px-8 max-w-6xl mx-auto relative z-10">
      <SectionHeading
        index="07"
        label="INITIATE CONNECTION"
        title="Let's build something that doesn't break under pressure."
        subtitle="Open for quantitative development, high-concurrency systems, AI engineering roles, and algorithmic collaborations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        {/* Left Column: Direct Contact Info & Socials */}
        <div className="lg:col-span-6 space-y-8">
          {/* Email Quick Action Card */}
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-[#0E1016] border border-slate-200 dark:border-white/10 shadow-sm space-y-3">
            <div className="text-xs font-mono text-slate-500 dark:text-gray-500 uppercase font-semibold">
              Direct Inquiries
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                className="text-lg md:text-xl font-mono text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-accent-lime transition-colors flex items-center gap-2 font-medium"
              >
                <Mail size={18} className="text-sky-600 dark:text-sky-400" />
                <span>{PORTFOLIO_DATA.personal.email}</span>
              </a>

              <Button
                size="sm"
                variant="ghost"
                onClick={handleCopyEmail}
                icon={copiedEmail ? <Check size={14} className="text-emerald-600 dark:text-accent-lime" /> : <Copy size={14} />}
              >
                {copiedEmail ? 'Copied' : 'Copy'}
              </Button>
            </div>
          </div>

          {/* Phone Quick Action Card */}
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-[#0E1016] border border-slate-200 dark:border-white/10 shadow-sm space-y-3">
            <div className="text-xs font-mono text-slate-500 dark:text-gray-500 uppercase font-semibold">
              Telephone / WhatsApp
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={`tel:${PORTFOLIO_DATA.personal.phone.replace(/\s+/g, '')}`}
                className="text-lg md:text-xl font-mono text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-accent-lime transition-colors flex items-center gap-2 font-medium"
              >
                <Phone size={18} className="text-emerald-600 dark:text-emerald-400" />
                <span>{PORTFOLIO_DATA.personal.phone}</span>
              </a>

              <Button
                size="sm"
                variant="ghost"
                onClick={handleCopyPhone}
                icon={copiedPhone ? <Check size={14} className="text-emerald-600 dark:text-accent-lime" /> : <Copy size={14} />}
              >
                {copiedPhone ? 'Copied' : 'Copy'}
              </Button>
            </div>
          </div>

          {/* Social Profiles Grid */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-slate-500 dark:text-gray-500 uppercase font-semibold">
              Algorithmic Profiles & Network
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <a
                href={PORTFOLIO_DATA.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-50 dark:bg-white/[0.02] hover:bg-slate-100 dark:hover:bg-white/[0.06] rounded-xl border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/20 transition-all font-mono text-xs flex items-center gap-2 text-slate-700 dark:text-gray-300 hover:text-slate-950 dark:hover:text-white font-medium"
              >
                <Linkedin size={15} className="text-blue-600 dark:text-blue-400" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PORTFOLIO_DATA.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-50 dark:bg-white/[0.02] hover:bg-slate-100 dark:hover:bg-white/[0.06] rounded-xl border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/20 transition-all font-mono text-xs flex items-center gap-2 text-slate-700 dark:text-gray-300 hover:text-slate-950 dark:hover:text-white font-medium"
              >
                <Github size={15} className="text-slate-800 dark:text-gray-200" />
                <span>GitHub</span>
              </a>

              <a
                href={PORTFOLIO_DATA.socials.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-50 dark:bg-white/[0.02] hover:bg-slate-100 dark:hover:bg-white/[0.06] rounded-xl border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/20 transition-all font-mono text-xs flex items-center gap-2 text-slate-700 dark:text-gray-300 hover:text-slate-950 dark:hover:text-white font-medium"
              >
                <Trophy size={15} className="text-sky-600 dark:text-sky-400" />
                <span>Codeforces</span>
              </a>

              <a
                href={PORTFOLIO_DATA.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-50 dark:bg-white/[0.02] hover:bg-slate-100 dark:hover:bg-white/[0.06] rounded-xl border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/20 transition-all font-mono text-xs flex items-center gap-2 text-slate-700 dark:text-gray-300 hover:text-slate-950 dark:hover:text-white font-medium"
              >
                <Trophy size={15} className="text-amber-600 dark:text-amber-400" />
                <span>LeetCode</span>
              </a>

              <a
                href={PORTFOLIO_DATA.socials.codechef}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-50 dark:bg-white/[0.02] hover:bg-slate-100 dark:hover:bg-white/[0.06] rounded-xl border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/20 transition-all font-mono text-xs flex items-center gap-2 text-slate-700 dark:text-gray-300 hover:text-slate-950 dark:hover:text-white font-medium"
              >
                <Trophy size={15} className="text-purple-600 dark:text-purple-400" />
                <span>CodeChef</span>
              </a>

              <a
                href={PORTFOLIO_DATA.socials.eolymp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-50 dark:bg-white/[0.02] hover:bg-slate-100 dark:hover:bg-white/[0.06] rounded-xl border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/20 transition-all font-mono text-xs flex items-center gap-2 text-slate-700 dark:text-gray-300 hover:text-slate-950 dark:hover:text-white font-medium"
              >
                <ExternalLink size={15} className="text-emerald-600 dark:text-emerald-400" />
                <span>Eolymp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Working Contact Form */}
        <div className="lg:col-span-6">
          <div className="p-8 rounded-2xl bg-slate-50 dark:bg-[#0E1016] border border-slate-200 dark:border-white/10 shadow-lg dark:shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100 dark:border-white/5 font-mono text-xs">
              <span className="text-emerald-700 dark:text-accent-lime font-bold">// TRANSMISSION_FORM</span>
              <span className="text-slate-500 dark:text-gray-500">ENCRYPTED_ENDPOINT</span>
            </div>

            {formSubmitted ? (
              <div className="py-12 text-center space-y-4 font-mono">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 dark:bg-accent-lime/10 border border-emerald-500/30 dark:border-accent-lime/30 flex items-center justify-center mx-auto text-emerald-700 dark:text-accent-lime">
                  <Check size={28} />
                </div>
                <h4 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  Message Dispatched Successfully
                </h4>
                <p className="text-sm text-slate-600 dark:text-gray-400 font-light max-w-sm mx-auto">
                  Thank you for reaching out! A direct transmission has opened addressed to ap7458725@gmail.com. I will review and respond promptly.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="text-xs text-emerald-700 dark:text-accent-lime underline pt-2 cursor-pointer font-bold"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                <div>
                  <label className="block text-slate-600 dark:text-gray-400 mb-1.5 uppercase font-medium">
                    Your Name / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Jane Doe, Jane Street"
                    className="w-full bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 dark:focus:border-accent-lime/50 transition-colors font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-gray-400 mb-1.5 uppercase font-medium">
                    Your Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. jane@company.com"
                    className="w-full bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 dark:focus:border-accent-lime/50 transition-colors font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-gray-400 mb-1.5 uppercase font-medium">
                    Message / Project Scope *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Discuss an internship role, algorithmic project, or architecture review..."
                    className="w-full bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 dark:focus:border-accent-lime/50 transition-colors font-mono resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  variant="primary"
                  disabled={isSending}
                  icon={<Send size={15} className={isSending ? 'animate-spin' : ''} />}
                  className="w-full mt-2"
                >
                  {isSending ? 'Opening Transmission...' : 'Dispatch Message'}
                </Button>
                <p className="text-[11px] text-slate-500 dark:text-gray-400 text-center font-mono mt-1">
                  Directly transmits to <span className="text-slate-800 dark:text-gray-300 font-semibold">ap7458725@gmail.com</span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer Bottom Strip */}
      <div className="pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-600 dark:text-gray-400">
        {/* Left: Brand & Local Time */}
        <div className="flex items-center gap-3">
          <CrowLogo size={24} />
          <div>
            <div className="text-slate-900 dark:text-white font-semibold">Abhishek Pandey (SilverCrow)</div>
            <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
              <Clock size={11} className="text-emerald-600 dark:text-accent-lime" />
              <span>{istTime || 'IST (UTC+5:30)'}</span>
            </div>
          </div>
        </div>

        {/* Center: Attribution */}
        <div className="text-center text-slate-500 text-[11px]">
          Built with React, TypeScript & WebGPU · Designed & engineered by Abhishek
        </div>

        {/* Right: Back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 text-slate-600 dark:text-gray-400 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer group font-medium"
        >
          <span>BACK TO TOP</span>
          <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
};
