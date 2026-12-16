import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  buildWikiGuidePageJsonLd,
  buildWikiGuidePageMetadata,
  type GuidePageConfig,
} from '@/application/guide-page.service';
import { WikiGuideArticleView } from '@/components/macro/WikiGuideArticleView';
import { JsonLd } from '@/components/micro/JsonLd';
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import {
  SILVER_PALACE_GAME,
  SILVER_PALACE_GUIDE_ARTICLES,
  getSilverPalaceGuideArticle,
} from '@/di/container';

export const revalidate = 300;

const GUIDE_CFG: GuidePageConfig = {
  gameName: 'Silver Palace',
  wikiTitle: 'Silver Palace Wiki',
  hubPath: '/silver-palace',
  guidesPath: '/silver-palace/guides',
  fallbackBannerUrl: SILVER_PALACE_GAME.bannerUrl,
};

export function generateStaticParams() {
  return SILVER_PALACE_GUIDE_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildWikiGuidePageMetadata(getSilverPalaceGuideArticle(slug), GUIDE_CFG);
}

export default async function SilverPalaceGuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getSilverPalaceGuideArticle(slug);
  if (!article) notFound();

  return (
    <>
      <JsonLd data={buildWikiGuidePageJsonLd(article, GUIDE_CFG)} />
      <SilverPalaceShell activeNav="guides" breadcrumbLabel={article.title}>
        <WikiGuideArticleView
          article={article}
          backHref="/silver-palace/guides"
          backLabel="All Silver Palace Guides"
        />
      </SilverPalaceShell>
    </>
  );
}
