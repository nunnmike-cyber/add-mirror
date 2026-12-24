import {
  DEFAULT_OG_ALT,
  DefaultOgCard,
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderOgImage,
} from '@/lib/og-image';

export const runtime = 'nodejs';
export const alt = DEFAULT_OG_ALT;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpenGraphImage() {
  return renderOgImage(<DefaultOgCard />);
}
