import {Link} from '~/components/Link';

const SLIDES = [
  {label: 'SS25 Collection', title: 'The Art of\nEssential Dressing', sub: 'Thoughtfully made pieces for every season'},
  {label: 'New Arrivals', title: 'Clean Lines,\nEndless Possibility', sub: 'Wardrobe foundations built to last'},
  {label: 'Maison Noir', title: 'Wear Less,\nLive More', sub: 'Quality over quantity, always'},
];

export function HomeHero() {
  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        height: '95vh',
        minHeight: '600px',
        background: '#f0eeea',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      <style>{`
        @keyframes hFade {
          from { opacity: 0; transform: translateY(1.5rem); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-label  { animation: hFade 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s both; }
        .hero-title  { animation: hFade 0.9s cubic-bezier(0.16,1,0.3,1) 0.25s both; }
        .hero-sub    { animation: hFade 0.9s cubic-bezier(0.16,1,0.3,1) 0.4s both; }
        .hero-cta    { animation: hFade 0.9s cubic-bezier(0.16,1,0.3,1) 0.55s both; }
        .hero-img-bg {
          position: absolute; inset: 0; z-index: 0;
          background: linear-gradient(135deg, #ede9e3 0%, #e8e2d9 40%, #ddd5c8 100%);
        }
        .hero-img-bg::after {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(to right, rgba(240,238,234,0.85) 40%, rgba(240,238,234,0.2) 100%);
        }
        .hero-shape {
          position: absolute; right: 0; top: 0; bottom: 0;
          width: 45%; z-index: 0;
          background: linear-gradient(160deg, #e2dbd2 0%, #cfc8bc 100%);
          clip-path: polygon(8% 0, 100% 0, 100% 100%, 0% 100%);
        }
        .hero-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: transparent; border: 1px solid var(--ink);
          transition: background 0.3s, border-color 0.3s;
          cursor: pointer;
        }
        .hero-dot.active { background: var(--ink); }
      `}</style>

      {/* Background shapes */}
      <div className="hero-img-bg" />
      <div className="hero-shape" />

      {/* Vertical text accent */}
      <div style={{
        position: 'absolute', right: '2.5rem', top: '50%',
        transform: 'translateY(-50%) rotate(90deg)',
        transformOrigin: 'center',
        fontSize: '0.5rem', letterSpacing: '0.3em',
        textTransform: 'uppercase', color: 'var(--muted)',
        zIndex: 2,
      }}>
        Maison Noir — SS25
      </div>

      {/* Main content */}
      <div style={{
        position: 'relative', zIndex: 2,
        paddingLeft: 'var(--site-pad)',
        paddingRight: 'var(--site-pad)',
        maxWidth: 'var(--site-max)',
        width: '100%',
        margin: '0 auto',
        paddingBottom: 'clamp(3rem, 6vw, 5rem)',
      }}>
        <p className="hero-label" style={{
          fontSize: '0.6rem', letterSpacing: '0.25em',
          textTransform: 'uppercase', color: 'var(--muted)',
          marginBottom: '1.25rem',
        }}>
          {SLIDES[0].label}
        </p>

        <h1 className="hero-title display" style={{
          fontSize: 'clamp(3.5rem, 8vw, 8rem)',
          lineHeight: 1.0,
          color: 'var(--ink)',
          marginBottom: '1.75rem',
          whiteSpace: 'pre-line',
        }}>
          {SLIDES[0].title}
        </h1>

        <p className="hero-sub" style={{
          fontSize: 'clamp(0.85rem, 1.2vw, 1rem)',
          color: 'var(--muted)',
          marginBottom: '2.5rem',
          maxWidth: '26rem',
          lineHeight: 1.7,
        }}>
          {SLIDES[0].sub}
        </p>

        <div className="hero-cta" style={{display: 'flex', gap: '1.5rem', alignItems: 'center'}}>
          <Link
            to="/collections/all"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
              fontSize: '0.65rem', fontWeight: 500,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--ink)', textDecoration: 'none',
              borderBottom: '1px solid var(--ink)',
              paddingBottom: '0.2rem',
            }}
          >
            Shop Collection
            <span style={{fontSize: '0.9rem'}}>→</span>
          </Link>
          <Link
            to="/collections"
            style={{
              fontSize: '0.65rem', fontWeight: 400,
              letterSpacing: '0.15em', textTransform: 'uppercase',
              color: 'var(--muted)', textDecoration: 'none',
            }}
          >
            View All
          </Link>
        </div>

        {/* Slide dots */}
        <div style={{
          position: 'absolute', right: 'var(--site-pad)', bottom: 'clamp(3rem,6vw,5rem)',
          display: 'flex', gap: '0.5rem',
        }}>
          {SLIDES.map((_, i) => (
            <div key={i} className={`hero-dot${i === 0 ? ' active' : ''}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
