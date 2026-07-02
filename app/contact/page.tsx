import Reveal from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';

const BG = '#1D1A17';

type InfoItem =
  | { label: string; lines: string[]; hrefs?: string[]; external?: boolean; inline?: false }
  | { label: string; lines: string[]; hrefs: string[]; inline: true }
  | { label: string; icons: React.ReactNode[]; hrefs: string[] };

const info: InfoItem[] = [
  { label: 'Adresă',  lines: ['AFI Mall Brașov, Bdul 15 Noiembrie 78, Brașov'] },
  { label: 'Telefon', lines: ['+40 738 845 862', '+40 368 415 739'], hrefs: ['tel:+40738845862', 'tel:+40368415739'], inline: true },
  { label: 'Email',   lines: ['eatafi@prato.ro'], hrefs: ['mailto:eatafi@prato.ro'] },
  { label: 'Program', lines: ['Zilnic 10:00 – 22:00'] },
  {
    label: 'Social',
    icons: [
      <svg key="fb" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06c0 5 3.66 9.15 8.44 9.9v-7h-2.54v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04z" />
      </svg>,
      <svg key="ig" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>,
    ],
    hrefs: ['https://www.facebook.com/PratoCorner', 'https://www.instagram.com/prato.corner'],
  },
];

const rowStyle: React.CSSProperties = { borderBottom: '1px solid rgba(201,162,86,0.07)' };
const labelStyle: React.CSSProperties = {
  fontFamily: 'var(--font-lato), sans-serif',
  fontSize: '0.58rem',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: 'rgba(201,162,86,0.6)',
};
const valueStyle: React.CSSProperties = {
  fontFamily: 'var(--font-cormorant), serif',
  fontSize: '1.08rem',
  color: '#8A7A6A',
};

export default function ContactPage() {
  return (
    <div style={{ background: BG, minHeight: '100vh' }}>

      {/* ── Page header ──────────────────────────── */}
      <div className="pt-44 pb-24 text-center" style={{ background: BG }}>
        <Reveal>
          <span
            className="block tracking-[0.4em] uppercase mb-5"
            style={{ fontFamily: 'var(--font-lato), sans-serif', fontSize: '0.6rem', color: 'rgba(201,162,86,0.65)' }}
          >
            Prato Corner
          </span>
        </Reveal>
        <Reveal delay={120}>
          <h1 style={{
            fontFamily: 'var(--font-playfair), serif',
            fontSize: 'clamp(2.4rem,6vw,4.5rem)',
            color: '#ECE7DF',
            fontWeight: 400,
            lineHeight: 1.1,
          }}>
            Contact & Rezervări
          </h1>
        </Reveal>
        <Reveal delay={220}>
          <div className="flex items-center gap-4 justify-center mt-6">
            <div style={{ width: 48, height: 1, background: 'linear-gradient(90deg,transparent,rgba(201,162,86,0.45))' }} />
            <span style={{ color: 'rgba(201,162,86,0.55)', fontSize: '0.4rem' }}>◆</span>
            <div style={{ width: 48, height: 1, background: 'linear-gradient(90deg,rgba(201,162,86,0.45),transparent)' }} />
          </div>
        </Reveal>
      </div>

      {/* ── Contact info + form ───────────────────── */}
      <section className="py-24" style={{ background: BG }}>
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

            {/* Left – Info */}
            <div>
              <Reveal>
                <span
                  className="block tracking-[0.28em] uppercase mb-4"
                  style={{ fontFamily: 'var(--font-lato), sans-serif', fontSize: '0.6rem', color: 'rgba(201,162,86,0.65)' }}
                >
                  Informații
                </span>
              </Reveal>
              <Reveal delay={90}>
                <h2
                  className="mb-4"
                  style={{ fontFamily: 'var(--font-playfair), serif', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', color: '#ECE7DF', lineHeight: 1.2 }}
                >
                  Veniți să ne vizitați
                </h2>
              </Reveal>
              <Reveal delay={160}>
                <div className="mb-10" style={{ width: 36, height: 1, background: 'rgba(201,162,86,0.4)' }} />
              </Reveal>

              {info.map((item, i) => (
                <Reveal key={item.label} delay={220 + i * 60}>
                  <div className="py-6 flex gap-8" style={rowStyle}>
                    <span className="shrink-0 w-20 pt-0.5" style={labelStyle}>{item.label}</span>

                    {'icons' in item ? (
                      <div className="flex items-center gap-5">
                        {item.icons.map((icon, j) => (
                          <a
                            key={j}
                            href={item.hrefs[j]}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-icon"
                            aria-label={j === 0 ? 'Facebook' : 'Instagram'}
                          >
                            {icon}
                          </a>
                        ))}
                      </div>
                    ) : item.inline ? (
                      <div className="flex items-center gap-2 flex-wrap">
                        {item.lines.map((line, j) => (
                          <span key={j} className="flex items-center gap-2">
                            {j > 0 && <span style={{ ...valueStyle, color: '#55483C' }}>/</span>}
                            <a
                              href={item.hrefs[j]}
                              className="transition-colors duration-300 hover:text-[#C9A256]"
                              style={valueStyle}
                            >
                              {line}
                            </a>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-col gap-1">
                        {item.lines.map((line, j) =>
                          item.hrefs?.[j] ? (
                            <a
                              key={j}
                              href={item.hrefs[j]}
                              target={item.external ? '_blank' : undefined}
                              rel={item.external ? 'noopener noreferrer' : undefined}
                              className="transition-colors duration-300 hover:text-[#C9A256]"
                              style={valueStyle}
                            >
                              {line}
                            </a>
                          ) : (
                            <span key={j} style={valueStyle}>{line}</span>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Right – Form */}
            <div>
              <Reveal delay={70}>
                <span
                  className="block tracking-[0.28em] uppercase mb-4"
                  style={{ fontFamily: 'var(--font-lato), sans-serif', fontSize: '0.6rem', color: 'rgba(201,162,86,0.65)' }}
                >
                  Mesaj
                </span>
              </Reveal>
              <Reveal delay={150}>
                <h2
                  className="mb-4"
                  style={{ fontFamily: 'var(--font-playfair), serif', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', color: '#ECE7DF', lineHeight: 1.2 }}
                >
                  Scrieți-ne
                </h2>
              </Reveal>
              <Reveal delay={210}>
                <div className="mb-10" style={{ width: 36, height: 1, background: 'rgba(201,162,86,0.4)' }} />
              </Reveal>
              <Reveal delay={290}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
