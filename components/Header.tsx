'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const nav = [
  { href: '/', label: 'Acasă' },
  { href: '/menu', label: 'Meniu' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? 'rgba(29,26,23,0.94)'
          : 'rgba(29,26,23,0.6)',
        backdropFilter: 'blur(20px)',
        borderBottom: scrolled
          ? '1px solid rgba(201,162,86,0.1)'
          : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-end h-20">

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="relative text-[11px] tracking-[0.18em] uppercase transition-all duration-300 group"
              style={{
                fontFamily: 'var(--font-lato), sans-serif',
                color: pathname === href ? '#C9A256' : 'rgba(236,231,223,0.6)',
              }}
            >
              {label}
              <span
                className="absolute -bottom-1 left-0 h-px bg-[#C9A256] transition-all duration-300"
                style={{ width: pathname === href ? '100%' : '0%' }}
              />
              <span className="absolute -bottom-1 left-0 h-px bg-[#C9A256] w-0 group-hover:w-full transition-all duration-500" />
            </Link>
          ))}

          <Link
            href="/contact"
            className="btn-gold text-[10px] tracking-[0.22em] uppercase px-7 py-3 font-semibold"
            style={{ fontFamily: 'var(--font-lato), sans-serif' }}
          >
            Rezervă
          </Link>
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Meniu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block h-px w-6 mb-1.5 last:mb-0 transition-all duration-300 origin-center"
              style={{
                background: '#C9A256',
                transform:
                  i === 0 && open ? 'rotate(45deg) translate(3px, 8px)'
                  : i === 1 && open ? 'scaleX(0) opacity(0)'
                  : i === 2 && open ? 'rotate(-45deg) translate(3px, -8px)'
                  : 'none',
                opacity: i === 1 && open ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-500"
        style={{ maxHeight: open ? '280px' : '0px' }}
      >
        <nav
          className="flex flex-col px-8 py-6 gap-5"
          style={{
            background: 'rgba(29,26,23,0.98)',
            borderTop: '1px solid rgba(201,162,86,0.1)',
          }}
        >
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="text-[11px] tracking-[0.2em] uppercase transition-colors duration-200"
              style={{
                fontFamily: 'var(--font-lato), sans-serif',
                color: pathname === href ? '#C9A256' : 'rgba(236,231,223,0.65)',
              }}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="btn-gold text-[10px] tracking-[0.22em] uppercase px-6 py-3 text-center font-semibold"
            style={{ fontFamily: 'var(--font-lato), sans-serif' }}
          >
            Rezervă o masă
          </Link>
        </nav>
      </div>
    </header>
  );
}
