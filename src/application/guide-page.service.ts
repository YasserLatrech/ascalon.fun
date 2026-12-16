import type { Metadata } from 'next';
import type { WikiGuideArticle } from '@/domain/wiki-guide';
import {
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';

export interface GuidePageConfig {
  readonly gameName: string;
  readonly wikiTitle: string;
  readonly hubPath: string;
  readonly guidesPath: string;
  readonly fallbackBannerUrl: string;
}

export function buildWikiGuidePageMetadata(
  article: WikiGuideArticle | undefined,
  cfg: GuidePageConfig
): Metadata {
  if (!article) {
    return {
      title: `Guide Not Found — ${cfg.wikiTitle}`,
      robots: { index: false, follow: false },
    };
  }
  return buildPageMetadata({
    title: `${article.title} — ${cfg.gameName}`,
    description: article.lead.slice(0, 158),
    path: `${cfg.guidesPath}/${article.slug}`,
    ogImage: article.eyecatch?.src ?? cfg.fallbackBannerUrl,
    ogImageAlt: article.title,
    type: 'article',
    keywords: [`${cfg.gameName} ${article.title}`, `${cfg.gameName} guide`],
  });
}

export function buildWikiGuidePageJsonLd(
  article: WikiGuideArticle,
  cfg: GuidePageConfig
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: article.title,
        description: article.lead,
        url: `${SITE_URL}${cfg.guidesPath}/${article.slug}`,
        image: article.eyecatch ? `${SITE_URL}${article.eyecatch.src}` : undefined,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: cfg.wikiTitle, path: cfg.hubPath },
        { name: 'Guides', path: cfg.guidesPath },
        { name: article.title, path: `${cfg.guidesPath}/${article.slug}` },
      ]),
    ],
  };
}
