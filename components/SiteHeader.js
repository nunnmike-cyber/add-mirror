import Link from 'next/link';

const COLORS = {
  cream: '#F9F5EE',
  warm: '#E8DCC8',
  ink: '#1A1410',
  accent: '#C4581A',
  muted: '#8A7A68',
};

const NAV_LINKS = [
  { label: 'Assessment', href: '/' },
  { label: 'Articles', href: '/articles' },
  { label: 'About', href: '/about' },
];

export default function SiteHeader() {
  return (
    <header
      style={{
        borderBottom: `1px solid ${COLORS.warm}`,
        background: COLORS.cream,
        padding: '14px 24px',
      }}
    >
      <div
        style={{
          maxWidth: 880,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 18,
            fontWeight: 700,
            color: COLORS.ink,
            textDecoration: 'none',
          }}
        >
          ADHD <span style={{ color: COLORS.accent, fontStyle: 'italic' }}>Mirror</span>
        </Link>
        <nav style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }} aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontFamily: "'Lora', Georgia, serif",
                fontSize: 14,
                color: COLORS.muted,
                textDecoration: 'none',
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
