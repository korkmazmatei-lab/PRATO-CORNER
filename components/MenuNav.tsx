'use client';

import { useRef, useEffect } from 'react';

interface MenuNavProps {
  categories: { id: string; label: string }[];
  active: string;
  onSelect: (id: string) => void;
}

export default function MenuNav({ categories, active, onSelect }: MenuNavProps) {
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [active]);

  return (
    <div className="flex gap-1 overflow-x-auto pb-1 no-sb">
      {categories.map((cat) => {
        const isActive = active === cat.id;
        return (
          <button
            key={cat.id}
            ref={isActive ? activeRef : null}
            onClick={() => onSelect(cat.id)}
            className="shrink-0 px-5 py-2.5 text-[10px] tracking-[0.18em] uppercase cursor-pointer transition-all duration-300"
            style={{
              fontFamily: 'var(--font-lato), sans-serif',
              color: isActive ? '#1D1A17' : 'rgba(138,122,106,0.8)',
              background: isActive ? '#C9A256' : 'transparent',
              border: isActive ? 'none' : '1px solid rgba(201,162,86,0.15)',
            }}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
