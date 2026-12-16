import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  buildWikiGuidePageJsonLd,
  buildWikiGuidePageMetadata,
  type GuidePageConfig,
} from '@/application/guide-page.service';
import { EndfieldShell } from '@/components/EndfieldShell';
import { WikiGuideArticleView } from '@/components/macro/WikiGuideArticleView';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  ENDFIELD_GAME,
  ENDFIELD_GUIDE_ARTICLES,
  getEndfieldGuideArticle,
} from '@/di/container';

export const revalidate = 300;

const GUIDE_CFG: GuidePageConfig = {
  gameName: 'Arknights: Endfield',
  wikiTitle: 'Arknights: Endfield Wiki',
  hubPath: '/arknights-endfield',
  guidesPath: '/arknights-endfield/guides',
  fallbackBannerUrl: ENDFIELD_GAME.bannerUrl,
};

export function generateStaticParams() {
  return ENDFIELD_GUIDE_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildWikiGuidePageMetadata(getEndfieldGuideArticle(slug), GUIDE_CFG);
}

export default async function EndfieldGuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getEndfieldGuideArticle(slug);
  if (!article) notFound();

  return (
    <>
      <JsonLd data={buildWikiGuidePageJsonLd(article, GUIDE_CFG)} />
      <EndfieldShell activeNav="guides" breadcrumbLabel={article.title}>
        <WikiGuideArticleView
          article={article}
          backHref="/arknights-endfield/guides"
          backLabel="All Arknights: Endfield Guides"
        />
      </EndfieldShell>
    </>
  );
}
