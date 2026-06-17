const ITEMS = [
  'New Arrivals', 'Free Returns', 'Sustainable Fashion',
  'SS25 Collection', 'Ethical Sourcing', 'Free Shipping Over $150',
  'New Arrivals', 'Free Returns', 'Sustainable Fashion',
  'SS25 Collection', 'Ethical Sourcing', 'Free Shipping Over $150',
];

export function HomeMarquee() {
  return (
    <div style={{
      overflow: 'hidden',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      padding: '0.75rem 0',
      background: 'var(--white)',
    }}>
      <div className="marquee-track">
        {ITEMS.map((item, i) => (
          <span key={i} style={{
            display: 'inline-flex', alignItems: 'center', gap: '1.25rem',
            paddingRight: '1.25rem',
            fontSize: '0.58rem', fontWeight: 500,
            letterSpacing: '0.28em', textTransform: 'uppercase',
            color: 'var(--muted)', whiteSpace: 'nowrap',
          }}>
            {item}
            <span style={{
              width: '3px', height: '3px', borderRadius: '50%',
              background: 'var(--border)', display: 'inline-block',
            }} />
          </span>
        ))}
      </div>
    </div>
  );
}
