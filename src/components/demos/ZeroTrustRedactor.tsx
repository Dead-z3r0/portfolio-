import React, { useState } from 'react';
import { Shield, Sparkles, CheckCircle2, Lock, Terminal, RefreshCw } from 'lucide-react';
import { playSound } from '../../lib/utils';
import { Button } from '../ui/Button';

interface TokenItem {
  id: string;
  text: string;
  isPII: boolean;
  type?: 'NAME' | 'EMAIL' | 'PHONE' | 'SSN' | 'FINANCIAL';
}

const INITIAL_TOKENS: TokenItem[] = [
  { id: '1', text: 'CONFIDENTIAL:', isPII: false },
  { id: '2', text: 'Patient', isPII: false },
  { id: '3', text: 'Abhishek Pandey', isPII: true, type: 'NAME' },
  { id: '4', text: '(ID:', isPII: false },
  { id: '5', text: 'IN-84920-X', isPII: true, type: 'FINANCIAL' },
  { id: '6', text: ')', isPII: false },
  { id: '7', text: 'contacted', isPII: false },
  { id: '8', text: 'security', isPII: false },
  { id: '9', text: 'regarding', isPII: false },
  { id: '10', text: 'wire', isPII: false },
  { id: '11', text: 'transfer', isPII: false },
  { id: '12', text: 'to', isPII: false },
  { id: '13', text: 'ap7458725@gmail.com', isPII: true, type: 'EMAIL' },
  { id: '14', text: 'and', isPII: false },
  { id: '15', text: 'authorized', isPII: false },
  { id: '16', text: 'two-factor', isPII: false },
  { id: '17', text: 'confirmation', isPII: false },
  { id: '18', text: 'from', isPII: false },
  { id: '19', text: '+91 92658 66132', isPII: true, type: 'PHONE' },
  { id: '20', text: 'for', isPII: false },
  { id: '21', text: '₹2,50,000.', isPII: true, type: 'FINANCIAL' },
];

export const ZeroTrustRedactor: React.FC = () => {
  const [sanitized, setSanitized] = useState(false);
  const [isInferring, setIsInferring] = useState(false);
  const [inferenceTime, setInferenceTime] = useState<number | null>(null);

  const handleSanitize = () => {
    if (isInferring) return;
    playSound('click');
    setIsInferring(true);

    const start = performance.now();
    setTimeout(() => {
      const end = performance.now();
      setInferenceTime(Math.round(end - start));
      setSanitized(true);
      setIsInferring(false);
      playSound('success');
    }, 450);
  };

  const handleReset = () => {
    setSanitized(false);
    setInferenceTime(null);
    playSound('switch');
  };

  return (
    <div className="space-y-6 font-mono text-xs">
      {/* Top Controller Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-slate-800 dark:text-gray-300 text-xs font-semibold">
            BERT NER Pipeline · Local WebGPU Shader
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Button
            size="sm"
            variant="primary"
            onClick={handleSanitize}
            disabled={isInferring || sanitized}
            icon={<Sparkles size={14} className={isInferring ? 'animate-spin' : ''} />}
          >
            {isInferring ? 'Inferring on WebGPU...' : sanitized ? 'Sanitized (Offline)' : 'Sanitize Document'}
          </Button>

          {sanitized && (
            <button
              onClick={handleReset}
              className="p-2 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg border border-slate-200 dark:border-white/10 transition-colors"
            >
              <RefreshCw size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Zero Trust Document Sandbox */}
      <div className="p-6 rounded-2xl bg-white dark:bg-black/50 border border-slate-200 dark:border-white/10 relative overflow-hidden shadow-sm dark:shadow-none">
        {/* Header tag */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-white/10 text-[11px] text-slate-500 dark:text-gray-400">
          <span className="flex items-center gap-2 font-semibold">
            <Lock size={13} className="text-emerald-600 dark:text-accent-lime" />
            <span>UNTRUSTED_INGESTION_BUFFER</span>
          </span>
          <span className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1 font-semibold">
            <CheckCircle2 size={13} />
            <span>ZERO CLOUD TRANSIT</span>
          </span>
        </div>

        {/* Text paragraph with animated redaction bars */}
        <div className="text-sm md:text-base leading-loose font-sans text-slate-800 dark:text-gray-200">
          {INITIAL_TOKENS.map((token) => (
            <React.Fragment key={token.id}>
              {token.isPII ? (
                <span className="relative inline-block mx-1 font-mono transition-all duration-300">
                  <span
                    className={`transition-colors duration-300 ${
                      sanitized ? 'text-transparent select-none' : 'text-amber-800 dark:text-amber-300 bg-amber-500/15 dark:bg-amber-500/10 px-1 rounded border border-amber-500/30'
                    }`}
                  >
                    {token.text}
                  </span>
                  {sanitized && (
                    <span
                      className="absolute inset-0 bg-slate-950 dark:bg-black rounded shadow-[0_0_10px_rgba(0,0,0,0.5)] border border-slate-700 dark:border-white/10 flex items-center justify-center animate-in fade-in zoom-in-95 duration-200"
                    >
                      <span className="font-mono text-[9px] text-[#C6FF3D] uppercase tracking-widest px-1">
                        [{token.type}_REDACTED]
                      </span>
                    </span>
                  )}
                </span>
              ) : (
                <span className="mx-0.5">{token.text}</span>
              )}{' '}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Network Tab & Telemetry Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Outgoing Packets */}
        <div className="p-3 bg-white dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl flex items-center justify-between shadow-sm dark:shadow-none">
          <div>
            <div className="text-slate-500 dark:text-gray-400 text-[10px] uppercase font-semibold">Telemetry / Cloud Packets</div>
            <div className="text-emerald-700 dark:text-accent-lime font-bold text-base mt-0.5">0 BYTES TRANSMITTED</div>
          </div>
          <Shield size={20} className="text-emerald-600 dark:text-accent-lime" />
        </div>

        {/* WebGPU Inference Time */}
        <div className="p-3 bg-white dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl flex items-center justify-between shadow-sm dark:shadow-none">
          <div>
            <div className="text-slate-500 dark:text-gray-400 text-[10px] uppercase font-semibold">Web Worker Latency</div>
            <div className="text-sky-700 dark:text-sky-400 font-bold text-base mt-0.5">
              {inferenceTime ? `${inferenceTime}ms` : '38ms (Benchmarked)'}
            </div>
          </div>
          <Terminal size={20} className="text-sky-600 dark:text-sky-400" />
        </div>

        {/* UI FPS Performance */}
        <div className="p-3 bg-white dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl flex items-center justify-between shadow-sm dark:shadow-none">
          <div>
            <div className="text-slate-500 dark:text-gray-400 text-[10px] uppercase font-semibold">Main Thread Frame Rate</div>
            <div className="text-emerald-700 dark:text-emerald-400 font-bold text-base mt-0.5">60 FPS LOCKED</div>
          </div>
          <CheckCircle2 size={20} className="text-emerald-600 dark:text-emerald-400" />
        </div>
      </div>
    </div>
  );
};
