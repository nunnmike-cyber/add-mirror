import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { COLORS } from '@/lib/constants';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';
export const DEFAULT_OG_ALT =
  'ADHD Mirror — Adult ADHD Self-Assessment (ASRS v1.1) & Masking Check. Free WHO ASRS v1.1 score and masking breakdown.';

const FONT_DIR = join(process.cwd(), 'assets/fonts');

let fontsPromise;

export function loadOgFonts() {
  if (!fontsPromise) {
    fontsPromise = Promise.all([
      readFile(join(FONT_DIR, 'PlayfairDisplay-Bold.ttf')),
      readFile(join(FONT_DIR, 'PlayfairDisplay-BoldItalic.ttf')),
      readFile(join(FONT_DIR, 'Lora-Regular.ttf')),
      readFile(join(FONT_DIR, 'Lora-SemiBold.ttf')),
      readFile(join(FONT_DIR, 'Lora-Italic.ttf')),
    ]).then(([playfairBold, playfairBoldItalic, loraRegular, loraSemiBold, loraItalic]) => [
      { name: 'Playfair Display', data: playfairBold, style: 'normal', weight: 700 },
      { name: 'Playfair Display', data: playfairBoldItalic, style: 'italic', weight: 700 },
      { name: 'Lora', data: loraRegular, style: 'normal', weight: 400 },
      { name: 'Lora', data: loraSemiBold, style: 'normal', weight: 600 },
      { name: 'Lora', data: loraItalic, style: 'italic', weight: 400 },
    ]);
  }
  return fontsPromise;
}

function BrandLockup({ size = 28 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline' }}>
      <div
        style={{
          fontFamily: 'Playfair Display',
          fontSize: size,
          fontWeight: 700,
          color: COLORS.ink,
          letterSpacing: '-0.02em',
        }}
      >
        ADHD
      </div>
      <div
        style={{
          fontFamily: 'Playfair Display',
          fontSize: size,
          fontWeight: 700,
          fontStyle: 'italic',
          color: COLORS.accent,
          marginLeft: 10,
        }}
      >
        Mirror
      </div>
    </div>
  );
}

function Pill({ children }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        background: COLORS.paper,
        border: `1px solid ${COLORS.warm}`,
        borderRadius: 8,
        padding: '10px 16px',
        fontFamily: 'Lora',
        fontSize: 18,
        color: COLORS.inkLight,
      }}
    >
      {children}
    </div>
  );
}

function Frame({ children }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: COLORS.cream,
        position: 'relative',
      }}
    >
      <div
        style={{
          width: 18,
          height: '100%',
          background: COLORS.accent,
          display: 'flex',
        }}
      />
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '52px 68px 44px 60px',
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function DefaultOgCard() {
  return (
    <Frame>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            fontFamily: 'Playfair Display',
            fontSize: 18,
            letterSpacing: '0.22em',
            color: COLORS.accent,
            textTransform: 'uppercase',
            marginBottom: 22,
          }}
        >
          Free self-assessment · Adults worldwide
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline' }}>
          <div
            style={{
              fontFamily: 'Playfair Display',
              fontSize: 92,
              fontWeight: 700,
              color: COLORS.ink,
              lineHeight: 1,
              letterSpacing: '-0.03em',
            }}
          >
            ADHD
          </div>
          <div
            style={{
              fontFamily: 'Playfair Display',
              fontSize: 92,
              fontWeight: 700,
              fontStyle: 'italic',
              color: COLORS.accent,
              lineHeight: 1,
              marginLeft: 18,
            }}
          >
            Mirror
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 28,
            fontFamily: 'Lora',
            fontSize: 32,
            lineHeight: 1.35,
            color: COLORS.inkLight,
            maxWidth: 980,
          }}
        >
          Adult ADHD Self-Assessment & Masking Check
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 10,
            fontFamily: 'Lora',
            fontSize: 24,
            lineHeight: 1.4,
            color: COLORS.muted,
            maxWidth: 980,
          }}
        >
          Free ASRS v1.1 score + masking breakdown
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', gap: 12 }}>
          <Pill>ASRS v1.1</Pill>
          <Pill>Masking</Pill>
          <Pill>Optional Full Report</Pill>
        </div>
        <div
          style={{
            display: 'flex',
            fontFamily: 'Lora',
            fontSize: 22,
            color: COLORS.muted,
          }}
        >
          adhdmirror.com
        </div>
      </div>
    </Frame>
  );
}

function articleTitleSize(title) {
  if (title.length > 64) return 46;
  if (title.length > 50) return 52;
  if (title.length > 34) return 58;
  return 64;
}

export function ArticleOgCard({ title, subtitle }) {
  return (
    <Frame>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 28,
          }}
        >
          <BrandLockup size={30} />
          <div
            style={{
              display: 'flex',
              fontFamily: 'Playfair Display',
              fontSize: 16,
              letterSpacing: '0.2em',
              color: COLORS.accent,
              textTransform: 'uppercase',
            }}
          >
            ADHD Explained
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            width: 72,
            height: 4,
            background: COLORS.accent,
            marginBottom: 28,
          }}
        />
        <div
          style={{
            display: 'flex',
            fontFamily: 'Playfair Display',
            fontSize: articleTitleSize(title),
            fontWeight: 700,
            color: COLORS.ink,
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        {subtitle ? (
          <div
            style={{
              display: 'flex',
              marginTop: 22,
              fontFamily: 'Lora',
              fontSize: 24,
              fontStyle: 'italic',
              lineHeight: 1.4,
              color: COLORS.muted,
              maxWidth: 980,
            }}
          >
            {subtitle}
          </div>
        ) : null}
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontFamily: 'Lora',
            fontSize: 20,
            color: COLORS.muted,
          }}
        >
          Clinically grounded articles for adults
        </div>
        <div
          style={{
            display: 'flex',
            fontFamily: 'Lora',
            fontSize: 22,
            color: COLORS.muted,
          }}
        >
          adhdmirror.com
        </div>
      </div>
    </Frame>
  );
}

export async function renderOgImage(element) {
  const fonts = await loadOgFonts();
  return new ImageResponse(element, {
    ...OG_SIZE,
    fonts,
  });
}
