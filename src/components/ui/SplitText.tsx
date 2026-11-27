import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MOTION_EASINGS, MOTION_DURATIONS, MOTION_STAGGERS, useReducedMotion } from '../../lib/motion';

interface SplitTextProps {
  text: string;
  className?: string;
  splitBy?: 'words' | 'chars' | 'lines';
  delay?: number;
  duration?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
}

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  splitBy = 'words',
  delay = 0,
  duration = MOTION_DURATIONS.base,
  stagger,
  as: Component = 'div',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const prefersReduced = useReducedMotion();

  const staggerDuration =
    stagger ?? (splitBy === 'chars' ? MOTION_STAGGERS.fast : MOTION_STAGGERS.base);

  useEffect(() => {
    if (prefersReduced) {
      setIsInView(true);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [prefersReduced]);

  if (prefersReduced) {
    return <Component className={className}>{text}</Component>;
  }

  const items = React.useMemo(() => {
    if (splitBy === 'lines') {
      return text.split('\n');
    }
    if (splitBy === 'chars') {
      return text.split('');
    }
    return text.split(' ');
  }, [text, splitBy]);

  return (
    <Component ref={containerRef} className={`${className} flex flex-wrap`}>
      {items.map((item, index) => (
        <span
          key={index}
          className="inline-block overflow-hidden align-top"
          style={{ marginRight: splitBy === 'words' ? '0.28em' : splitBy === 'lines' ? '100%' : '0' }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            animate={isInView ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
            transition={{
              duration,
              delay: delay + index * staggerDuration,
              ease: MOTION_EASINGS.easeOutExpo,
            }}
          >
            {item === ' ' ? '\u00A0' : item}
          </motion.span>
        </span>
      ))}
    </Component>
  );
};
