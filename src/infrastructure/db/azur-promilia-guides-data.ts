import type { WikiGuideArticle } from '../../domain/wiki-guide';
import azurPromiliaGuides from './guides/azur-promilia-guides.json';

export const AZUR_PROMILIA_GUIDE_ARTICLES =
  azurPromiliaGuides as unknown as ReadonlyArray<WikiGuideArticle>;

export function getAzurPromiliaGuideArticle(slug: string): WikiGuideArticle | undefined {
  return AZUR_PROMILIA_GUIDE_ARTICLES.find((a) => a.slug === slug);
}
