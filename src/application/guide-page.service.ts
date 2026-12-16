import type { Metadata } from 'next';
import type { WikiGuideArticle } from '@/domain/wiki-guide';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
  resolveAbsoluteUrl,
  truncateMetaDescription,
  truncateMetaTitle,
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
  const hasGameName = article.title.toLowerCase().includes(cfg.gameName.toLowerCase());
  const rawTitle = hasGameName ? article.title : `${article.title} — ${cfg.gameName}`;
  return buildPageMetadata({
    title: truncateMetaTitle(rawTitle, 60),
    description: article.lead.slice(0, 158),
    path: `${cfg.guidesPath}/${article.slug}`,
    ogImage: article.eyecatch?.src ?? cfg.fallbackBannerUrl,
    ogImageAlt: article.title,
    type: 'article',
    keywords: [
      `${cfg.gameName} ${article.title}`,
      `${cfg.gameName} guide`,
      `${cfg.gameName} ${article.category.toLowerCase()}`,
    ],
  });
}

export function buildWikiGuidePageJsonLd(
  article: WikiGuideArticle,
  cfg: GuidePageConfig
): Record<string, unknown> {
  const path = `${cfg.guidesPath}/${article.slug}`;
  const url = resolveAbsoluteUrl(path);
  const hubUrl = resolveAbsoluteUrl(cfg.hubPath);
  const image = resolveAbsoluteUrl(article.eyecatch?.src ?? cfg.fallbackBannerUrl);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        headline: article.title,
        articleSection: article.category,
        description: truncateMetaDescription(article.lead, 220),
        url,
        image: [image],
        inLanguage: 'en',
        datePublished: '2026-12-14T00:00:00.000Z',
        dateModified: SITE_LASTMOD_ISO,
        author: { '@id': `${SITE_URL}/#organization` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        about: { '@id': `${hubUrl}#videogame` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.geo-summary'],
        },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: cfg.wikiTitle, path: cfg.hubPath },
        { name: 'Guides', path: cfg.guidesPath },
        { name: article.title, path },
      ]),
    ],
  };
}
