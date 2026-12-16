import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  buildWikiGuidePageJsonLd,
  buildWikiGuidePageMetadata,
  type GuidePageConfig,
} from '@/application/guide-page.service';
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import { WikiGuideArticleView } from '@/components/macro/WikiGuideArticleView';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_GUIDE_ARTICLES,
  getAzurPromiliaGuideArticle,
} from '@/di/container';

export const revalidate = 300;

const GUIDE_CFG: GuidePageConfig = {
  gameName: 'Azur Promilia',
  wikiTitle: 'Azur Promilia Wiki',
  hubPath: '/azur-promilia',
  guidesPath: '/azur-promilia/guides',
  fallbackBannerUrl: AZUR_PROMILIA_GAME.bannerUrl,
};

export function generateStaticParams() {
  return AZUR_PROMILIA_GUIDE_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildWikiGuidePageMetadata(getAzurPromiliaGuideArticle(slug), GUIDE_CFG);
}

export default async function AzurPromiliaGuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getAzurPromiliaGuideArticle(slug);
  if (!article) notFound();

  return (
    <>
      <JsonLd data={buildWikiGuidePageJsonLd(article, GUIDE_CFG)} />
      <AzurPromiliaShell activeNav="guides" breadcrumbLabel={article.title}>
        <WikiGuideArticleView
          article={article}
          backHref="/azur-promilia/guides"
          backLabel="All Azur Promilia Guides"
        />
      </AzurPromiliaShell>
    </>
  );
}
