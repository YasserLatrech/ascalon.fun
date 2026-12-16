import type { WikiGuideArticle } from '../../domain/wiki-guide';
import endfieldGuides from './guides/arknights-endfield-guides.json';

export const ENDFIELD_GUIDE_ARTICLES = endfieldGuides as unknown as ReadonlyArray<WikiGuideArticle>;

export function getEndfieldGuideArticle(slug: string): WikiGuideArticle | undefined {
  return ENDFIELD_GUIDE_ARTICLES.find((a) => a.slug === slug);
}
