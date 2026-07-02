import Reveal from './Reveal';

const top = [
  { src: '/gallery/prato-1.jpeg', alt: 'Preparate fine dining Prato Corner' },
  { src: '/gallery/prato-2.jpeg', alt: 'Bucătărie italiană autentică' },
];

const bottom = [
  { src: '/gallery/prato-3.jpeg', alt: 'Atmosfera Prato Corner' },
  { src: '/gallery/prato-4.jpeg', alt: 'Ingrediente premium' },
  { src: '/gallery/prato-5.jpeg', alt: 'Experiența culinară Prato' },
];

export default function GallerySection() {
  return (
    <section style={{ background: '#1D1A17', padding: '7rem 0' }}>
      <style>{`
        /* ── Editorial 2+3 gallery ── */
        .gal-row {
          display: grid;
          gap: 8px;
        }
        .gal-row-top { grid-template-columns: 1fr 1fr; }
        .gal-row-bot { grid-template-columns: 1fr 1fr 1fr; margin-top: 8px; }

        /* ── Image cells — no borders, no frames ── */
        .gal-cell {
          aspect-ratio: 3 / 2;
          overflow: hidden;
        }
        .gal-cell img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        /* ── Mobile: single column ── */
        @media (max-width: 680px) {
          .gal-row-top,
          .gal-row-bot { grid-template-columns: 1fr; }
        }
      `}</style>

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 2rem' }}>

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <Reveal>
            <span style={{
              display: 'block',
              fontFamily: 'var(--font-lato), sans-serif',
              fontSize: '0.58rem',
              letterSpacing: '0.38em',
              textTransform: 'uppercase',
              color: 'rgba(201,162,86,0.6)',
              marginBottom: '1rem',
            }}>
              Galerie
            </span>
          </Reveal>
          <Reveal delay={70}>
            <h2 style={{
              fontFamily: 'var(--font-playfair), serif',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
              color: '#ECE7DF',
              fontWeight: 400,
              lineHeight: 1.15,
            }}>
              Atmosfera Noastră
            </h2>
          </Reveal>
          <Reveal delay={130}>
            <div style={{
              width: 30,
              height: 1,
              background: 'rgba(201,162,86,0.3)',
              margin: '1.2rem auto 0',
            }} />
          </Reveal>
        </div>

        {/* Row 1 — 2 images */}
        <Reveal delay={80} y={8}>
          <div className="gal-row gal-row-top">
            {top.map((img) => (
              <div key={img.src} className="gal-cell">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </Reveal>

        {/* Row 2 — 3 images */}
        <Reveal delay={140} y={8}>
          <div className="gal-row gal-row-bot">
            {bottom.map((img) => (
              <div key={img.src} className="gal-cell">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
