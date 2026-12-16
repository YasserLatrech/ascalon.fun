import type { WikiGuideArticle } from '../../domain/wiki-guide';
import silverPalaceGuides from './guides/silver-palace-guides.json';

export const SILVER_PALACE_GUIDE_ARTICLES = silverPalaceGuides as unknown as ReadonlyArray<WikiGuideArticle>;

export function getSilverPalaceGuideArticle(slug: string): WikiGuideArticle | undefined {
  return SILVER_PALACE_GUIDE_ARTICLES.find((a) => a.slug === slug);
}
