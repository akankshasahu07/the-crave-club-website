import React, { useEffect, useRef, useState } from 'react';

interface SlideRevealProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up';
  delayMs?: number;
  className?: string;
}

const HIDDEN_TRANSFORM: Record<'left' | 'right' | 'up', string> = {
  left: '-translate-x-14 opacity-0',
  right: 'translate-x-14 opacity-0',
  up: 'translate-y-12 opacity-0',
};

export const SlideReveal: React.FC<SlideRevealProps> = ({
  children,
  direction = 'left',
  delayMs = 0,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });

  useEffect(() => {
    if (visible) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const delayClass =
    delayMs === 120 ? 'delay-[120ms]' : delayMs === 180 ? 'delay-[180ms]' : '';

  return (
    <div
      ref={containerRef}
      className={`transform-gpu transition-[transform,opacity] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${delayClass} ${
        visible ? 'translate-x-0 translate-y-0 opacity-100' : HIDDEN_TRANSFORM[direction]
      } ${className}`}
    >
      {children}
    </div>
  );
};
