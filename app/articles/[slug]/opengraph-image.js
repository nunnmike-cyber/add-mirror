import { ARTICLES } from '@/lib/articles';
import {
  ArticleOgCard,
  DEFAULT_OG_ALT,
  DefaultOgCard,
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderOgImage,
} from '@/lib/og-image';

export const runtime = 'nodejs';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export async function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.id }));
}

export async function generateImageMetadata({ params }) {
  const resolved = await params;
  const article = ARTICLES.find((item) => item.id === resolved.slug);
  return [
    {
      id: 'card',
      alt: article
        ? `${article.title} — ADHD Mirror`
        : DEFAULT_OG_ALT,
      size: OG_SIZE,
      contentType: OG_CONTENT_TYPE,
    },
  ];
}

export default async function ArticleOpenGraphImage({ params }) {
  const { slug } = await params;
  const article = ARTICLES.find((item) => item.id === slug);

  if (!article) {
    return renderOgImage(<DefaultOgCard />);
  }

  return renderOgImage(
    <ArticleOgCard title={article.title} subtitle={article.subtitle} />
  );
}
