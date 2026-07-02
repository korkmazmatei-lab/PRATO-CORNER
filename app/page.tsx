import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { featuredItems } from '@/lib/menu-data';

const BG = '#1D1A17';

const testimonials = [
  {
    name: 'Andreea M.',
    text: 'Cel mai bun tiramisù din Brașov, fără nicio îndoială. Atmosfera rafinată și preparatele italienești autentice ne-au cucerit de la prima vizită.',
  },
  {
    name: 'Mihai & Ioana T.',
    text: 'Am organizat cina aniversară la Prato Corner — a depășit orice așteptare. Tagliatelle ai Frutti di Mare a fost o revelație culinară.',
  },
  {
    name: 'Radu C.',
    text: 'Filetto Prato este pur și simplu excepțional. Black Angus gătit perfect, cu hribi și cremă de trufe. O experiență pe care o recomand cu căldură.',
  },
];

const cats = ['Paste', 'Pizza', 'Din Mare', 'Din Fermă', 'Deserturi', 'Cocktailuri'];

const pillars = [
  {
    it: 'Autenticità',
    ro: 'Autenticitate',
    text: 'Rețete transmise din generație în generație din inima Italiei — fidele tradiției, respectuoase față de savoare.',
  },
  {
    it: 'Ingredienti',
    ro: 'Ingrediente',
    text: 'Mozzarella di bufala, prosciutto crudo, trufe proaspete, pesto genovese — selectate din Italia, săptămânal.',
  },
  {
    it: 'Atmosfera',
    ro: 'Atmosferă',
    text: 'Un cadru construit pentru momentele care contează — conversații memorabile și cine de neuitat.',
  },
  {
    it: 'Artigianalità',
    ro: 'Măiestrie',
    text: 'Fiecare preparat este opera unui bucătar dedicat — de la tehnica impecabilă la prezentarea finală.',
  },
];

function Label({ text }: { text: string }) {
  return (
    <span
      className="block tracking-[0.38em] uppercase mb-5"
      style={{ fontFamily: 'var(--font-lato), sans-serif', fontSize: '0.6rem', color: 'rgba(201,162,86,0.65)' }}
    >
      {text}
    </span>
  );
}

function GoldLine() {
  return (
    <div className="flex items-center gap-4 justify-center my-8">
      <div style={{ width: 48, height: 1, background: 'linear-gradient(90deg,transparent,rgba(201,162,86,0.45))' }} />
      <span style={{ color: 'rgba(201,162,86,0.5)', fontSize: '0.4rem' }}>◆</span>
      <div style={{ width: 48, height: 1, background: 'linear-gradient(90deg,rgba(201,162,86,0.45),transparent)' }} />
    </div>
  );
}

export default function HomePage() {
  return (
    <div style={{ background: BG }}>

      {/* ══ HERO ══════════════════════════════════════════════ */}
      <section className="min-h-screen flex items-center justify-center" style={{ background: BG }}>
        <div className="text-center px-6 max-w-3xl mx-auto">
          <div
            className="flex items-center justify-center mb-6"
            style={{ gap: '18px', animation: 'hFade 1s ease 0.1s both' }}
          >
            <a href="https://www.facebook.com/PratoCorner" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06c0 5 3.66 9.15 8.44 9.9v-7h-2.54v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/prato.corner" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
              </svg>
            </a>
          </div>
          <p
            className="tracking-[0.36em] mb-10"
            style={{
              fontFamily: 'var(--font-lato), sans-serif',
              fontSize: '0.6rem',
              color: 'rgba(201,162,86,0.65)',
              animation: 'hFade 1s ease 0.2s both',
            }}
          >
            AFI Mall Brașov &nbsp;·&nbsp; Bucătărie Italiană
          </p>

          <div
            style={{
              animation: 'hFade 1.2s ease 0.3s both',
              padding: '1.5rem 0 0.5rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <img
              src="/logo-prato-gold.svg"
              alt="Prato"
              style={{
                width: 'clamp(220px, 36vw, 340px)',
                height: 'auto',
                display: 'block',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-lato), sans-serif',
                fontSize: 'clamp(0.55rem, 1.2vw, 0.82rem)',
                letterSpacing: '0.52em',
                paddingLeft: '0.52em',
                color: 'rgb(74.901961%,61.568627%,39.607843%)',
                fontWeight: 300,
                marginTop: '0.55rem',
                textTransform: 'uppercase',
              }}
            >
              Corner
            </span>
          </div>

          <GoldLine />

          <p
            style={{
              fontFamily: 'var(--font-cormorant), serif',
              fontStyle: 'italic',
              fontSize: '0.9rem',
              color: 'rgba(201,162,86,0.4)',
              letterSpacing: '0.18em',
              marginBottom: '2rem',
              animation: 'hFade 1s ease 0.6s both',
            }}
          >
            Dove ogni cena diventa un ricordo.
          </p>

          <p
            className="mb-12"
            style={{
              fontFamily: 'var(--font-cormorant), serif',
              fontStyle: 'italic',
              fontSize: 'clamp(1.05rem,2.4vw,1.3rem)',
              color: '#8A7A6A',
              lineHeight: 1.8,
              animation: 'hFade 1s ease 0.7s both',
            }}
          >
            Savoarea Italiei autentice — ingrediente de excepție,<br className="hidden sm:block" />
            rețete tradiționale și o atmosferă care transformă<br className="hidden sm:block" />
            fiecare masă într-o amintire.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            style={{ animation: 'hFade 1s ease 0.9s both' }}
          >
            <Link
              href="/menu"
              className="btn-gold text-[11px] tracking-[0.22em] uppercase px-10 py-4 font-semibold"
              style={{ fontFamily: 'var(--font-lato), sans-serif' }}
            >
              Explorează Meniul
            </Link>
            <Link
              href="/contact"
              className="btn-outline text-[11px] tracking-[0.22em] uppercase px-10 py-4"
              style={{ fontFamily: 'var(--font-lato), sans-serif' }}
            >
              Rezervă o Masă
            </Link>
          </div>
        </div>

        <style>{`
          @keyframes hFade {
            from { opacity: 0; transform: translateY(16px); }
            to   { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </section>

      {/* ══ POVESTEA NOASTRĂ ══════════════════════════════════ */}
      <section className="py-24" style={{ background: BG }}>
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

            {/* Left */}
            <div>
              <Reveal><Label text="Povestea Noastră" /></Reveal>
              <Reveal delay={90}>
                <h2
                  className="mb-6"
                  style={{
                    fontFamily: 'var(--font-playfair), serif',
                    fontSize: 'clamp(1.8rem,3.5vw,2.7rem)',
                    color: '#ECE7DF',
                    lineHeight: 1.2,
                  }}
                >
                  O bucătărie care<br />
                  <em style={{ color: '#C9A256' }}>vorbește italiană</em>
                </h2>
              </Reveal>
              <Reveal delay={160}>
                <div style={{ width: 36, height: 1, background: 'linear-gradient(90deg,#C9A256,transparent)', marginBottom: '1.75rem' }} />
              </Reveal>
              <Reveal delay={230}>
                <p
                  className="mb-5"
                  style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: '1.12rem', color: '#8A7A6A', lineHeight: 1.9 }}
                >
                  La Prato Corner, fiecare preparat este o declarație de dragoste față de tradiția culinară italiană. Aducem la masă autenticitatea ingredientelor din Italia — mozzarella di bufala, prosciutto crudo, trufe proaspete și pesto genovese preparat în fiecare zi.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <p style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: '1.12rem', color: '#8A7A6A', lineHeight: 1.9 }}>
                  Bucătarii noștri transformă rețete clasice în experiențe memorabile, cu atenție la fiecare detaliu — de la prima gustare până la ultimul strop de tiramisù.
                </p>
              </Reveal>
              <Reveal delay={340}>
                <p
                  className="mt-8 mb-1"
                  style={{
                    fontFamily: 'var(--font-cormorant), serif',
                    fontStyle: 'italic',
                    fontSize: '0.95rem',
                    color: 'rgba(201,162,86,0.38)',
                    letterSpacing: '0.04em',
                    paddingLeft: '1rem',
                    borderLeft: '1px solid rgba(201,162,86,0.16)',
                  }}
                >
                  "Cuciniamo con amore, serviamo con passione."
                </p>
              </Reveal>
              <Reveal delay={400}>
                <div className="flex gap-10 mt-10">
                  {[
                    { n: '80+',    l: 'Preparate' },
                    { n: '★★★★★', l: 'Fine dining' },
                  ].map(({ n, l }) => (
                    <div key={l}>
                      <p style={{ fontFamily: 'var(--font-playfair), serif', fontSize: '1.4rem', color: '#C9A256' }}>{n}</p>
                      <p style={{ fontFamily: 'var(--font-lato), sans-serif', fontSize: '0.56rem', color: '#55483C', letterSpacing: '0.18em', textTransform: 'uppercase', marginTop: 4 }}>{l}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Right — quote with baroque frame */}
            <Reveal delay={130} x={16} y={0}>
              <div className="baroque-frame">
                <span aria-hidden="true" className="bfc bfc-tl" />
                <span aria-hidden="true" className="bfc bfc-tr" />
                <span aria-hidden="true" className="bfc bfc-bl" />
                <span aria-hidden="true" className="bfc bfc-br" />
                <span aria-hidden="true" className="bfo bfo-t" />
                <span aria-hidden="true" className="bfo bfo-b" />
                <div className="py-14 px-10" style={{
                  background: 'rgba(255,255,255,0.022)',
                }}>
                  <span
                    className="block mb-4"
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: '3.5rem', color: 'rgba(201,162,86,0.13)', lineHeight: 0.75 }}
                  >
                    "
                  </span>
                  <p
                    className="mb-4"
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontStyle: 'italic', fontSize: '1.85rem', color: '#ECE7DF', lineHeight: 1.35 }}
                  >
                    La nostra cucina<br />parla italiano.
                  </p>
                  <p style={{ fontFamily: 'var(--font-cormorant), serif', fontStyle: 'italic', fontSize: '0.88rem', color: '#55483C', letterSpacing: '0.02em' }}>
                    — Bucătăria noastră vorbește italiană.
                  </p>

                  <div style={{ width: 28, height: 1, background: 'rgba(201,162,86,0.28)', margin: '1.75rem 0' }} />

                  <div className="grid grid-cols-2 gap-0">
                    {[
                      ['Ingrediente', 'Italia & Local'],
                      ['Stil',        'Fine Dining'],
                      ['Atmosferă',   'Elegantă'],
                      ['Calitate',    'Fără compromis'],
                    ].map(([l, v]) => (
                      <div key={l} className="py-3" style={{ borderTop: '1px solid rgba(201,162,86,0.07)' }}>
                        <p style={{ fontFamily: 'var(--font-lato), sans-serif', fontSize: '0.55rem', color: 'rgba(201,162,86,0.4)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 3 }}>{l}</p>
                        <p style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: '0.9rem', color: '#8A7A6A' }}>{v}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══ MENIU PREVIEW ═════════════════════════════════════ */}
      <section className="py-20" style={{ background: BG }}>
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-12">
            <Reveal><Label text="Il Nostro Menù" /></Reveal>
            <Reveal delay={100}>
              <h2 style={{ fontFamily: 'var(--font-playfair), serif', fontSize: 'clamp(2rem,5vw,3.4rem)', color: '#ECE7DF', lineHeight: 1.15 }}>
                Preparate de Excepție
              </h2>
            </Reveal>
            <Reveal delay={180}><GoldLine /></Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredItems.map((item, i) => (
              <Reveal key={item.name} delay={i * 60}>
                <div className="p-8 flex flex-col h-full" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <span
                    className="block mb-3 tracking-[0.22em] uppercase"
                    style={{ fontFamily: 'var(--font-lato), sans-serif', fontSize: '0.55rem', color: 'rgba(201,162,86,0.5)' }}
                  >
                    {cats[i]}
                  </span>
                  <h3
                    className="flex-1 mb-3"
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontStyle: 'italic', fontSize: '1.25rem', color: '#ECE7DF', lineHeight: 1.35 }}
                  >
                    {item.name}
                  </h3>
                  <p
                    className="mb-5"
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: '0.85rem', color: '#55483C', lineHeight: 1.65 }}
                  >
                    {item.description}
                  </p>
                  <div
                    className="flex items-center justify-between pt-4"
                    style={{ borderTop: '1px solid rgba(201,162,86,0.07)' }}
                  >
                    <span style={{ fontFamily: 'var(--font-playfair), serif', fontSize: '1.05rem', color: '#C9A256' }}>
                      {item.price % 1 === 0 ? item.price : item.price.toFixed(1)} lei
                    </span>
                    {item.weight && (
                      <span style={{ fontFamily: 'var(--font-lato), sans-serif', fontSize: '0.58rem', color: '#55483C' }}>
                        {item.weight}
                      </span>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={240}>
            <div className="text-center mt-14">
              <Link
                href="/menu"
                className="btn-outline inline-block text-[11px] tracking-[0.22em] uppercase px-12 py-4"
                style={{ fontFamily: 'var(--font-lato), sans-serif' }}
              >
                Meniu Complet
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Transitional phrase ───────────────────────────────── */}
      <div className="text-center py-3" style={{ background: BG }}>
        <Reveal>
          <p style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontStyle: 'italic',
            fontSize: '0.82rem',
            color: '#55483C',
            letterSpacing: '0.14em',
          }}>
            Tradizione italiana, reinterpretata con eleganza.
          </p>
        </Reveal>
      </div>

      {/* ══ LA NOSTRA FILOSOFIA ═══════════════════════════════ */}
      <section className="py-20" style={{ background: BG }}>
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-12">
            <Reveal><Label text="La Nostra Filosofia" /></Reveal>
            <Reveal delay={80}>
              <h2 style={{ fontFamily: 'var(--font-playfair), serif', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', color: '#ECE7DF', lineHeight: 1.15 }}>
                Filozofia Noastră
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <div style={{ width: 30, height: 1, background: 'rgba(201,162,86,0.32)', margin: '1.25rem auto 0' }} />
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {pillars.map(({ it, ro, text }, i) => (
              <Reveal key={it} delay={i * 80}>
                <div>
                  <span
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-cormorant), serif',
                      fontStyle: 'italic',
                      fontSize: '0.88rem',
                      color: 'rgba(201,162,86,0.48)',
                      letterSpacing: '0.06em',
                      marginBottom: '0.6rem',
                    }}
                  >
                    {it}
                  </span>
                  <div style={{ width: 22, height: 1, background: 'rgba(201,162,86,0.28)', marginBottom: '1rem' }} />
                  <h3
                    style={{
                      fontFamily: 'var(--font-playfair), serif',
                      fontSize: '1.05rem',
                      color: '#ECE7DF',
                      fontWeight: 400,
                      marginBottom: '0.75rem',
                    }}
                  >
                    {ro}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'var(--font-cormorant), serif',
                      fontSize: '1.02rem',
                      color: '#8A7A6A',
                      lineHeight: 1.82,
                    }}
                  >
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALE ══════════════════════════════════════ */}
      <section className="py-20" style={{ background: BG }}>
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-10">
            <Reveal><Label text="Testimoniale" /></Reveal>
            <Reveal delay={90}>
              <h2 style={{ fontFamily: 'var(--font-playfair), serif', fontSize: 'clamp(1.8rem,4vw,2.7rem)', color: '#ECE7DF' }}>
                Ce Spun Clienții Noștri
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5" style={{
                fontFamily: 'var(--font-cormorant), serif',
                fontStyle: 'italic',
                fontSize: '0.85rem',
                color: '#55483C',
                letterSpacing: '0.1em',
              }}>
                Le parole dei nostri ospiti parlano per noi.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 90}>
                <div className="py-2">
                  <span
                    className="block mb-4"
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: '3rem', color: 'rgba(201,162,86,0.15)', lineHeight: 0.8 }}
                  >
                    "
                  </span>
                  <div className="flex gap-0.5 mb-5">
                    {[...Array(5)].map((_, k) => (
                      <span key={k} style={{ color: '#C9A256', fontSize: '0.62rem', opacity: 0.72 }}>★</span>
                    ))}
                  </div>
                  <p
                    className="mb-7"
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontStyle: 'italic', fontSize: '1.08rem', color: '#8A7A6A', lineHeight: 1.85 }}
                  >
                    {t.text}
                  </p>
                  <div className="flex items-center gap-3">
                    <div style={{ width: 18, height: 1, background: 'rgba(201,162,86,0.4)' }} />
                    <span style={{ fontFamily: 'var(--font-lato), sans-serif', fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#55483C' }}>
                      {t.name}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ═══════════════════════════════════════════════ */}
      <section className="py-16 text-center" style={{ background: BG }}>
        <div className="max-w-xl mx-auto px-8">
          <Reveal>
            <Label text="Rezervări" />
            <h2
              className="mb-5"
              style={{ fontFamily: 'var(--font-playfair), serif', fontSize: 'clamp(1.7rem,3.5vw,2.5rem)', color: '#ECE7DF', lineHeight: 1.2 }}
            >
              Rezervați masa dvs.
            </h2>
            <p
              className="mb-10"
              style={{ fontFamily: 'var(--font-cormorant), serif', fontStyle: 'italic', fontSize: '1.08rem', color: '#8A7A6A', lineHeight: 1.75 }}
            >
              Vă invităm să descoperiți bucătăria italiană autentică<br className="hidden sm:block" />
              într-un cadru elegant și rafinat.
            </p>
            <Link
              href="/contact"
              className="btn-gold inline-block text-[11px] tracking-[0.22em] uppercase px-12 py-4 font-semibold"
              style={{ fontFamily: 'var(--font-lato), sans-serif' }}
            >
              Rezervă o Masă
            </Link>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
