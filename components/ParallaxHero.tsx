'use client';

import { useEffect, useRef } from 'react';

export default function ParallaxHero({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleScroll = () => {
      const s = window.scrollY;
      el.style.transform = `translateY(${s * 0.16}px)`;
      el.style.opacity = String(Math.max(0, 1 - s * 0.0017));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
