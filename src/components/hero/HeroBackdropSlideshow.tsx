import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../../lib/motion';

interface BackdropSlide {
  id: string;
  title: string;
  subtitle: string;
  codeSnippet: string;
  metric: string;
  diagramSvg: React.ReactNode;
}

export const HeroBackdropSlideshow: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  // 3 Monochrome project screenshot / architectural layers
  const SLIDES: BackdropSlide[] = [
    {
      id: 'ncd-engine',
      title: 'SYS://NCD-CAS-ENGINE',
      subtitle: 'High-Concurrency Atomic Allocation Engine · WAL Invariant Check',
      metric: '10,000 req/s · 0.00% Drift · 25ms Window',
      codeSnippet: `cas_atomic_commit(inventory_ptr, expected_alloc, next_token) {
  uint64_t wal_checkpoint = sqlite3_wal_checkpoint_v2();
  if (__atomic_compare_exchange_n(inventory_ptr, &expected_alloc, ...)) {
    sha256_append_block(&ledger_chain, token, timestamp);
    return ALLOC_COMMITTED_OK;
  }
}`,
      diagramSvg: (
        <svg viewBox="0 0 800 400" className="w-full h-full opacity-60">
          <defs>
            <pattern id="grid1" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" strokeWidth="0.5" opacity="0.15" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid1)" />
          {/* Blocks */}
          <rect x="60" y="80" width="180" height="90" rx="8" fill="#141822" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
          <text x="80" y="115" fill="#ffffff" fontFamily="monospace" fontSize="12" opacity="0.8">// INCOMING TRANSACTIONS</text>
          <text x="80" y="140" fill="#ffffff" fontFamily="monospace" fontSize="16" fontWeight="bold">10,000+ PARALLEL</text>
          <path d="M 240 125 L 340 125" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
          {/* CAS Core */}
          <rect x="340" y="60" width="220" height="130" rx="12" fill="#1a2030" stroke="#ffffff" strokeWidth="1.5" opacity="0.85" />
          <text x="365" y="100" fill="#ffffff" fontFamily="monospace" fontSize="13" fontWeight="bold">ATOMIC CAS / WAL ENGINE</text>
          <text x="365" y="125" fill="#ffffff" fontFamily="monospace" fontSize="11" opacity="0.7">Memory Lock Manager</text>
          <text x="365" y="150" fill="#ffffff" fontFamily="monospace" fontSize="11" opacity="0.7">Zero Double-Spend State</text>
          <path d="M 560 125 L 660 125" stroke="#ffffff" strokeWidth="1.5" opacity="0.6" />
          {/* Ledger */}
          <rect x="660" y="80" width="100" height="90" rx="8" fill="#141822" stroke="#ffffff" strokeWidth="1" opacity="0.7" />
          <text x="680" y="120" fill="#ffffff" fontFamily="monospace" fontSize="11">SHA-256</text>
          <text x="680" y="140" fill="#ffffff" fontFamily="monospace" fontSize="10" opacity="0.6">LEDGER</text>
        </svg>
      ),
    },
    {
      id: 'zero-trust',
      title: 'SYS://ZERO-TRUST-PII-DLP',
      subtitle: 'On-Device WebGPU Inference · Zero Cloud Transit · Local BERT NER',
      metric: '0 Bytes Outbound · 60 FPS Locked · In-Browser ONNX',
      codeSnippet: `async function sanitizeDocumentOffline(buffer: ArrayBuffer) {
  const gpuDevice = await navigator.gpu.requestDevice();
  const workerPool = createWorkerPool('./ner-worker.ts', { concurrency: 4 });
  const embeddings = await workerPool.computeTensors(buffer);
  return redactBoundingTokens(embeddings, { threshold: 0.98 });
}`,
      diagramSvg: (
        <svg viewBox="0 0 800 400" className="w-full h-full opacity-60">
          <defs>
            <pattern id="grid2" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" strokeWidth="0.5" opacity="0.15" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid2)" />
          {/* Pipeline */}
          <rect x="80" y="70" width="160" height="110" rx="8" fill="#141822" stroke="#ffffff" strokeWidth="1" opacity="0.7" />
          <text x="100" y="105" fill="#ffffff" fontFamily="monospace" fontSize="12">// CLIENT SANDBOX</text>
          <text x="100" y="130" fill="#ffffff" fontFamily="monospace" fontSize="14" fontWeight="bold">0 BYTES TRANSIT</text>
          <text x="100" y="152" fill="#ffffff" fontFamily="monospace" fontSize="10" opacity="0.6">Airplane Mode Verified</text>
          <path d="M 240 125 L 340 125" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
          {/* WebGPU node */}
          <circle cx="440" cy="125" r="70" fill="#182032" stroke="#ffffff" strokeWidth="1.5" opacity="0.85" />
          <text x="390" y="120" fill="#ffffff" fontFamily="monospace" fontSize="12" fontWeight="bold">WEBGPU CORE</text>
          <text x="400" y="140" fill="#ffffff" fontFamily="monospace" fontSize="10" opacity="0.7">BERT Pipeline</text>
          <path d="M 510 125 L 610 125" stroke="#ffffff" strokeWidth="1.5" opacity="0.6" />
          {/* Redacted Doc */}
          <rect x="610" y="70" width="130" height="110" rx="8" fill="#141822" stroke="#ffffff" strokeWidth="1" opacity="0.7" />
          <text x="625" y="110" fill="#ffffff" fontFamily="monospace" fontSize="11">REDACTED</text>
          <text x="625" y="132" fill="#ffffff" fontFamily="monospace" fontSize="13" fontWeight="bold">100% PII FREE</text>
        </svg>
      ),
    },
    {
      id: 'coding-gurukul',
      title: 'SYS://FULLSTACK-GURUKUL',
      subtitle: 'Real-Time Algorithmic Problem Sync · Express & MongoDB Compound Sharding',
      metric: '50+ Active Engineers · <200ms Latency · 100% Uptime',
      codeSnippet: `router.get('/problems/stream', authenticateJWT, async (req, res) => {
  const syncStream = MongoChangeStream.watch({ 'metadata.contestId': activeContest });
  res.setHeader('Content-Type', 'text/event-stream');
  syncStream.on('change', (diff) => res.write(\`data: \${JSON.stringify(diff)}\\n\\n\`));
});`,
      diagramSvg: (
        <svg viewBox="0 0 800 400" className="w-full h-full opacity-60">
          <defs>
            <pattern id="grid3" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" strokeWidth="0.5" opacity="0.15" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid3)" />
          {/* Cluster nodes */}
          <circle cx="150" cy="120" r="45" fill="#141822" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
          <text x="125" y="125" fill="#ffffff" fontFamily="monospace" fontSize="11">CLIENTS</text>
          <path d="M 195 120 L 330 120" stroke="#ffffff" strokeWidth="1.5" opacity="0.6" />
          {/* Microservices */}
          <rect x="330" y="75" width="180" height="90" rx="10" fill="#161e2c" stroke="#ffffff" strokeWidth="1.5" opacity="0.85" />
          <text x="350" y="110" fill="#ffffff" fontFamily="monospace" fontSize="12" fontWeight="bold">SYNC ENGINE</text>
          <text x="350" y="135" fill="#ffffff" fontFamily="monospace" fontSize="10" opacity="0.7">Sub-200ms Stream</text>
          <path d="M 510 120 L 630 120" stroke="#ffffff" strokeWidth="1.5" opacity="0.6" />
          {/* Atlas */}
          <rect x="630" y="75" width="120" height="90" rx="8" fill="#141822" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
          <text x="650" y="115" fill="#ffffff" fontFamily="monospace" fontSize="11">MONGO WAL</text>
          <text x="650" y="135" fill="#ffffff" fontFamily="monospace" fontSize="10" opacity="0.6">Indexed Cache</text>
        </svg>
      ),
    },
  ];

  // 8 seconds each, 1.6s fade
  useEffect(() => {
    if (prefersReduced) return;
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % SLIDES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [prefersReduced, SLIDES.length]);

  const slide = SLIDES[currentIdx];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* Slides cross-fade container */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          initial={prefersReduced ? { opacity: 0.12 } : { opacity: 0, scale: 1.0 }}
          animate={{
            opacity: 0.14,
            scale: prefersReduced ? 1.0 : [1.0, 1.06],
          }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.6, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 8.0, ease: 'linear' },
          }}
          className="absolute inset-0 flex items-center justify-center grayscale contrast-125"
        >
          {/* Diagram Backdrop */}
          <div className="w-full h-full max-w-6xl mx-auto flex flex-col justify-center px-6 relative">
            {/* Header Telemetry line */}
            <div className="flex items-center justify-between font-mono text-[11px] text-gray-400 border-b border-white/10 pb-2 mb-4">
              <span>{slide.title}</span>
              <span className="text-gray-500">{slide.metric}</span>
            </div>

            {/* Architecture SVG Blueprint */}
            <div className="w-full h-56 sm:h-72">
              {slide.diagramSvg}
            </div>

            {/* Code Snippet Underlay */}
            <pre className="font-mono text-[10px] text-gray-500 opacity-50 mt-2 overflow-hidden leading-relaxed">
              <code>{slide.codeSnippet}</code>
            </pre>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dark gradient overlay for editorial contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07080B]/80 via-[#07080B]/70 to-[#07080B] pointer-events-none" />

      {/* Radial vignette mask */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, transparent 35%, #07080B 92%)',
        }}
      />
    </div>
  );
};
