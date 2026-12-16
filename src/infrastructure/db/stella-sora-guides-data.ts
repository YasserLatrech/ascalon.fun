import type { WikiGuideArticle } from '../../domain/wiki-guide';
import stellaSoraGuides from './guides/stella-sora-guides.json';

export const STELLA_SORA_GUIDE_ARTICLES =
  stellaSoraGuides as unknown as ReadonlyArray<WikiGuideArticle>;

export function getStellaSoraGuideArticle(slug: string): WikiGuideArticle | undefined {
  return STELLA_SORA_GUIDE_ARTICLES.find((a) => a.slug === slug);
}
