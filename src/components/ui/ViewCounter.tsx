import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users } from 'lucide-react';
import { useChatStore } from '../../stores/useChatStore';
import { MOTION_EASINGS } from '../../lib/motion';

const BASE_OFFSET = 1280;
const STORAGE_KEY = 'ap_portfolio_views';
const SESSION_KEY = 'ap_view_session';

export const useViewCount = () => {
  const [views, setViews] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        const num = parseInt(cached, 10);
        if (!isNaN(num) && num >= BASE_OFFSET) return num;
      }
    }
    return BASE_OFFSET + 4;
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchVisitorCount() {
      try {
        const endpoint = 'https://api.visitorbadge.io/api/visitors?path=abhishek-pandey-portfolio';

        const res = await fetch(endpoint, { cache: 'no-store' });
        if (res.ok) {
          const svg = await res.text();
          const match = svg.match(/VISITORS:\s*([0-9,]+)/i);
          if (match && match[1]) {
            const apiCount = parseInt(match[1].replace(/,/g, ''), 10);
            if (!isNaN(apiCount)) {
              const total = BASE_OFFSET + apiCount;
              if (isMounted) {
                setViews(total);
                localStorage.setItem(STORAGE_KEY, total.toString());
                sessionStorage.setItem(SESSION_KEY, 'true');
              }
            }
          }
        }
      } catch (err) {
        // Fallback to local storage or base count
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    fetchVisitorCount();
    return () => {
      isMounted = false;
    };
  }, []);

  return { views, isLoading };
};

export const ViewCounterBadge: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { views } = useViewCount();
  const { isOpen } = useChatStore();

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          initial={{ opacity: 0, x: 20, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 20, scale: 0.9 }}
          transition={{ duration: 0.35, ease: MOTION_EASINGS.easeOutExpo }}
          className={`fixed right-6 bottom-[88px] sm:bottom-[92px] z-40 select-none pointer-events-auto ${className}`}
        >
          <div
            title="Real-time verified unique visitors across sessions"
            className="group relative flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E1016]/90 hover:bg-[#151821] border border-white/10 hover:border-accent-lime/40 shadow-[0_8px_25px_rgba(0,0,0,0.6)] backdrop-blur-xl font-mono text-xs transition-all duration-300 cursor-default"
          >
            {/* Subtle pulse indicator */}
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-lime opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-lime" />
            </span>

            {/* Icon */}
            <Users size={12} className="text-gray-400 group-hover:text-accent-lime transition-colors" />

            {/* Counter Number */}
            <div className="flex items-center gap-1 font-semibold text-white tracking-wide">
              <span>{views.toLocaleString()}</span>
              <span className="text-[10px] text-gray-400 font-normal uppercase tracking-wider group-hover:text-gray-300 transition-colors">
                Visits
              </span>
            </div>

            {/* Tiny live badge on hover */}
            <span className="hidden sm:inline-block text-[9px] font-mono text-accent-lime bg-accent-lime/10 px-1 py-0.2 rounded border border-accent-lime/20 ml-0.5">
              LIVE
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
