import Link from 'next/link';
import SiteFooter from '@/components/SiteFooter';
import {
  ASRS_ATTRIBUTION,
  EDITORIAL_TEAM,
  FULL_REPORT_PRICE,
  LAST_REVIEWED_LABEL,
  NON_AFFILIATION,
  SOURCES,
  UNDER_18_NOTICE,
} from '@/lib/site';

export const metadata = {
  title: 'About ADHD Mirror',
  description:
    'ADHD Mirror is an independent adult ADHD self-reflection resource for visitors worldwide, based on the WHO ASRS v1.1, with an optional Full Report. Methodology, editorial standards, and sources.',
  alternates: {
    canonical: 'https://adhdmirror.com/about',
  },
};

const COLORS = {
  cream: '#F9F5EE',
  paper: '#F2EBD9',
  warm: '#E8DCC8',
  ink: '#1A1410',
  inkLight: '#3D2E22',
  accent: '#C4581A',
  muted: '#8A7A68',
};

const SOURCE_LIST = [
  SOURCES.asrsHarvard,
  SOURCES.kessler2005,
  SOURCES.niceNg87,
  SOURCES.nhsAdultAdhd,
  SOURCES.nhsChoices,
  SOURCES.accessToWork,
];

export default function AboutPage() {
  return (
    <div style={{ minHeight: '100vh', background: COLORS.cream }}>
      <div style={{ maxWidth: 660, margin: '0 auto', padding: '60px 24px 80px' }}>
        <Link href="/" style={{ fontFamily: "'Lora', Georgia, serif", fontSize: 14, color: COLORS.muted, textDecoration: 'none', marginBottom: 40, display: 'inline-block' }}>
          ← Back to assessment
        </Link>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 11, letterSpacing: '0.2em', color: COLORS.accent, textTransform: 'uppercase', margin: '24px 0 16px' }}>
          About
        </div>
        <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(28px, 5vw, 46px)', fontWeight: 700, color: COLORS.ink, lineHeight: 1.1, margin: '0 0 16px' }}>
          About ADHD Mirror
        </h1>
        <p style={{ fontFamily: "'Lora', Georgia, serif", fontSize: 14, color: COLORS.muted, margin: '0 0 32px' }}>
          By {EDITORIAL_TEAM} · Last reviewed {LAST_REVIEWED_LABEL}
        </p>
        <div style={{ fontFamily: "'Lora', Georgia, serif", fontSize: 16, lineHeight: 1.8, color: COLORS.inkLight }}>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, color: COLORS.ink, margin: '0 0 12px' }}>An independent resource for visitors worldwide</h2>
          <p>
            ADHD Mirror is an independent adult ADHD self-reflection resource built for visitors worldwide. It helps adults see whether their experiences line up with how ADHD often presents, and prepare for a conversation with a doctor or clinician. The optional Full Report includes tailored regional editions for UK, US, and International users. UK visitors can use the NHS GP, Right to Choose, and Access to Work guidance immediately.
          </p>
          <p>{NON_AFFILIATION}</p>

          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, color: COLORS.ink, margin: '32px 0 12px' }}>What is free and what is paid</h2>
          <p>
            The assessment itself is free. After you finish, you receive an instant WHO ASRS v1.1 score and a masking breakdown, plus cluster scores, functional impact, and next-step guidance.
          </p>
          <p>
            An optional {FULL_REPORT_PRICE} Full Report unlocks a printable doctor / clinician-ready summary PDF, conversation scripts, GAD-7 and PHQ-9 screeners, an archetype breakdown, and tailored regional editions for UK, US, and International users. The printable summary is part of that paid report.
          </p>

          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, color: COLORS.ink, margin: '32px 0 12px' }}>Methodology</h2>
          <p>{ASRS_ATTRIBUTION}</p>
          <p>
            The free screen uses the ASRS v1.1 Part A logic: seven high-signal questions, with a positive screen when four or more are answered “Often” or “Always”. ADHD Mirror then adds its own weighted cluster scoring across inattention, executive dysfunction, hyperactivity-impulsivity, emotional intensity, and hyperfocus.
          </p>
          <p>
            The masking layer is ADHD Mirror’s own addition. It asks about compensatory effort — working harder to appear organised, feeling depleted by the end of the day, and hiding inner chaos — and can raise the overall score when masking is high, because standard checklists often miss people who have learned to cope in public.
          </p>
          <p>
            Archetype insights, conversation scripts, and the workplace guide in the Full Report are also ADHD Mirror’s own additions. They are written to help adults prepare for a conversation with a clinician. They are not diagnostic instruments.
          </p>

          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, color: COLORS.ink, margin: '32px 0 12px' }}>Editorial standards</h2>
          <p>
            Articles and site copy are produced by the {EDITORIAL_TEAM}. We write in British English, distinguish screening from diagnosis, and cite the WHO ASRS v1.1 alongside primary clinical references. For UK guidance we also cite official sources such as the NHS adult ADHD pages and NICE guideline NG87. Pages show a last-reviewed date so readers can see when the material was last checked.
          </p>
          <p>
            We do not present ADHD Mirror as an NHS service, a WHO product, or a Harvard Medical School tool. Where we mention those organisations, it is to identify the origin of the ASRS v1.1 or to point readers toward official clinical or UK healthcare information.
          </p>

          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, color: COLORS.ink, margin: '32px 0 12px' }}>Sources we cite</h2>
          <ul style={{ paddingLeft: 22, marginTop: 0 }}>
            {SOURCE_LIST.map((source) => (
              <li key={source.href + source.label} style={{ marginBottom: 8 }}>
                <a href={source.href} target="_blank" rel="noopener noreferrer" style={{ color: COLORS.accent }}>
                  {source.label}
                </a>
              </li>
            ))}
          </ul>

          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, color: COLORS.ink, margin: '32px 0 12px' }}>Privacy</h2>
          <p>
            Assessment answers stay in your browser. They are not sent to ADHD Mirror’s servers. Payment is handled by Stripe. See the <Link href="/privacy" style={{ color: COLORS.accent }}>Privacy Policy</Link> for the full detail.
          </p>

          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, color: COLORS.ink, margin: '32px 0 12px' }}>Not a diagnosis</h2>
          <p>
            ADHD Mirror is a self-reflection tool only. It does not provide medical advice, a clinical diagnosis, or any form of professional assessment. Only a qualified clinician can diagnose ADHD. If your results raise concerns, speak to a doctor or clinician.
          </p>
          <p>{UNDER_18_NOTICE}</p>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
