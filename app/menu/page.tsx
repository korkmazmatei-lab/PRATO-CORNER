'use client';

import { useState } from 'react';
import MenuItem from '@/components/MenuItem';
import MenuNav from '@/components/MenuNav';
import Reveal from '@/components/Reveal';
import { menuCategories } from '@/lib/menu-data';

const BG = '#1D1A17';

export default function MenuPage() {
  const [activeId, setActiveId] = useState(menuCategories[0].id);
  const active = menuCategories.find((c) => c.id === activeId) ?? menuCategories[0];

  return (
    <div style={{ background: BG, minHeight: '100vh' }}>
      {/* ── Page header ──────────────────────────── */}
      <div
        className="pt-44 pb-24 text-center"
        style={{ background: BG }}
      >

        <span
          className="block tracking-[0.4em] uppercase mb-5"
          style={{ fontFamily: 'var(--font-lato), sans-serif', fontSize: '0.6rem', color: 'rgba(201,162,86,0.65)' }}
        >
          Prato Corner · Brașov
        </span>

        <h1
          style={{
            fontFamily: 'var(--font-playfair), serif',
            fontSize: 'clamp(2.6rem,7vw,5rem)',
            color: '#ECE7DF',
            fontWeight: 400,
            lineHeight: 1.1,
          }}
        >
          Il Menù
        </h1>

        <div className="flex items-center gap-4 justify-center mt-6">
          <div style={{ width: 48, height: 1, background: 'linear-gradient(90deg,transparent,rgba(201,162,86,0.5))' }} />
          <span style={{ color: 'rgba(201,162,86,0.6)', fontSize: '0.4rem' }}>◆</span>
          <div style={{ width: 48, height: 1, background: 'linear-gradient(90deg,rgba(201,162,86,0.5),transparent)' }} />
        </div>

        <p
          className="mt-5"
          style={{ fontFamily: 'var(--font-cormorant), serif', fontStyle: 'italic', fontSize: '1.05rem', color: '#55483C' }}
        >
          Prețurile includ TVA
        </p>
      </div>

      {/* ── Category nav ─────────────────────────── */}
      <div className="max-w-5xl mx-auto px-8 pb-32">
        <div
          className="sticky top-20 z-30 py-4"
          style={{
            background: 'rgba(29,26,23,0.92)',
            backdropFilter: 'blur(16px)',
            borderBottom: '1px solid rgba(201,162,86,0.08)',
            marginLeft: -32,
            marginRight: -32,
            paddingLeft: 32,
            paddingRight: 32,
          }}
        >
          <MenuNav
            categories={menuCategories.map((c) => ({ id: c.id, label: c.label }))}
            active={activeId}
            onSelect={setActiveId}
          />
        </div>

        {/* Category heading */}
        <Reveal key={activeId}>
          <div className="mt-16 mb-12">
            <span
              className="block tracking-[0.25em] uppercase mb-3"
              style={{ fontFamily: 'var(--font-lato), sans-serif', fontSize: '0.58rem', color: 'rgba(201,162,86,0.5)' }}
            >
              Categorie
            </span>
            <h2
              className=""
              style={{
                fontFamily: 'var(--font-playfair), serif',
                fontSize: 'clamp(1.6rem,4vw,2.5rem)',
                color: '#ECE7DF',
                lineHeight: 1.2,
              }}
            >
              {active.label}
            </h2>
            <div style={{ width: 32, height: 1, background: 'rgba(201,162,86,0.45)', marginTop: 12 }} />
          </div>
        </Reveal>

        {/* Items — two columns on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16">
          {active.items.map((item, i) => (
            <Reveal key={item.name} delay={i * 30}>
              <MenuItem
                name={item.name}
                description={item.description}
                price={item.price}
                weight={item.weight}
              />
            </Reveal>
          ))}
        </div>

        {/* Allergen note */}
        <div className="mt-24 pt-10" style={{ borderTop: '1px solid rgba(201,162,86,0.07)' }}>
          <p
            className="mb-5"
            style={{ fontFamily: 'var(--font-playfair), serif', fontSize: '1rem', color: '#55483C' }}
          >
            Lista de Alergeni
          </p>
          <div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-2"
            style={{ fontFamily: 'var(--font-lato), sans-serif', fontSize: '0.68rem', color: '#3D3229', letterSpacing: '0.04em' }}
          >
            {['1. Ouă','2. Lapte','3. Pește','4. Crustacee','5. Moluște','6. Arahide',
              '7. Nuci','8. Susan','9. Gluten','10. Soia','11. Țelină','12. Muștar',
              '13. Lupin','14. Dioxid de sulf'].map((a) => (
              <span key={a}>{a}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
