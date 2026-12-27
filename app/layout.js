import SiteHeader from '@/components/SiteHeader';
import { ASRS_ATTRIBUTION, FREE_OFFER, PAID_OFFER, REGIONAL_EDITIONS } from '@/lib/site';

export const metadata = {
  metadataBase: new URL('https://adhdmirror.com'),
  title: {
    default: 'Adult ADHD Self-Assessment (ASRS v1.1) & Masking Check | ADHD Mirror',
    template: '%s | ADHD Mirror',
  },
  description:
    'Free adult ADHD self-assessment based on the WHO ASRS v1.1, with a masking check and score breakdown. Optional £3.99 (~$5 USD) Full Report includes a printable doctor / clinician-ready summary PDF, with UK, US, and International editions. Private, in-browser, about 5 minutes.',
  keywords: [
    'adult ADHD self-assessment',
    'ASRS v1.1',
    'ADHD masking check',
    'do I have ADHD',
    'ADHD test adults',
    'ADHD self assessment',
    'adult ADHD symptoms',
    'ADHD screening tool',
    'inattentive ADHD',
    'WHO ASRS v1.1',
    'NHS ADHD GP',
    'Right to Choose ADHD',
  ],
  openGraph: {
    title: 'Adult ADHD Self-Assessment (ASRS v1.1) & Masking Check',
    description:
      'Free WHO ASRS v1.1 score and masking breakdown for adults worldwide. Optional £3.99 (~$5 USD) Full Report with a printable doctor / clinician-ready summary and UK, US, and International editions.',
    type: 'website',
    url: 'https://adhdmirror.com',
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Adult ADHD Self-Assessment (ASRS v1.1) & Masking Check',
    description:
      'Free WHO ASRS v1.1 score and masking breakdown for adults worldwide. Optional £3.99 (~$5 USD) Full Report with a printable doctor / clinician-ready summary and UK, US, and International editions.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Lora:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'ADHD Mirror — Adult ADHD Self-Assessment (ASRS v1.1) & Masking Check',
              url: 'https://adhdmirror.com',
              description: `${FREE_OFFER} ${PAID_OFFER} ${REGIONAL_EDITIONS} ${ASRS_ATTRIBUTION}`,
              applicationCategory: 'HealthApplication',
              inLanguage: 'en-GB',
              offers: [
                { '@type': 'Offer', name: 'Free score breakdown', price: '0', priceCurrency: 'GBP' },
                { '@type': 'Offer', name: 'Full Report', price: '3.99', priceCurrency: 'GBP' },
              ],
              audience: { '@type': 'Audience', audienceType: 'Adults wondering if they have ADHD' },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'Can this test tell me if I have ADHD?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'No self-assessment tool can diagnose ADHD — only a qualified clinician can do that. This assessment is based on the WHO Adult ADHD Self-Report Scale (ASRS v1.1), developed with researchers at Harvard Medical School and NYU. ADHD Mirror is independent and is not affiliated with or endorsed by the WHO, Harvard Medical School, or the NHS.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What is free, and what is in the £3.99 Full Report?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'The free assessment gives you an instant WHO ASRS v1.1 score and masking breakdown. The optional £3.99 (~$5 USD) Full Report adds a printable doctor / clinician-ready summary PDF, conversation scripts, GAD-7 and PHQ-9 screeners, an archetype breakdown, and tailored regional editions for UK (NHS GP, Right to Choose and Access to Work), US, and International users.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What is ADHD masking?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Masking is when a person with ADHD learns to hide or compensate for their symptoms — appearing organised or calm on the outside while struggling significantly on the inside.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'How is this different from other ADHD quizzes?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'ADHD Mirror uses a two-tier scoring system based on the ASRS Part A screen, weighted by which symptom clusters are most predictive of ADHD in adults. It also separately assesses masking, emotional dysregulation, executive dysfunction, and functional impairment.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Is ADHD different in women?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. Women and girls are significantly underdiagnosed with ADHD, often because they present with inattentive symptoms and are more likely to mask effectively.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What should I do if my results suggest I might have ADHD?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Start by speaking to a doctor or clinician. If you unlock the optional Full Report, you can print a doctor / clinician-ready summary to take to that appointment. UK visitors can also use the NHS GP, Right to Choose, and Access to Work edition.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Can adults be diagnosed with ADHD for the first time?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. Many adults reach their 30s, 40s, or even later before receiving an ADHD diagnosis. Adult diagnosis is increasingly recognised, including by the NHS in the UK.',
                  },
                },
              ],
            }),
          }}
        />
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-98H66NRCH1" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-98H66NRCH1');
            `,
          }}
        />
      </head>
      <body style={{ margin: 0, fontFamily: 'var(--font-lora), Georgia, serif' }}>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
