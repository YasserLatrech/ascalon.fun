import type { WikiGuideArticle } from '../../domain/wiki-guide';
import nteGuides from './guides/nte-guides.json';

export const NTE_GUIDE_ARTICLES = nteGuides as unknown as ReadonlyArray<WikiGuideArticle>;

export function getNteGuideArticle(slug: string): WikiGuideArticle | undefined {
  return NTE_GUIDE_ARTICLES.find((a) => a.slug === slug);
}
