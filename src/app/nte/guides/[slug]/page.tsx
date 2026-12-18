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
import { NteShell } from '@/components/NteShell';
import { NTE_GUIDE_ARTICLES, getNteGuideArticle } from '@/di/container';

export const revalidate = 300;

const GUIDE_CFG: GuidePageConfig = {
  gameName: 'NTE',
  wikiTitle: 'NTE Wiki',
  hubPath: '/nte',
  guidesPath: '/nte/guides',
  fallbackBannerUrl: '/banners/games/nte-wiki-hero.webp',
};

export function generateStaticParams() {
  return NTE_GUIDE_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildWikiGuidePageMetadata(getNteGuideArticle(slug), GUIDE_CFG);
}

export default async function NteGuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getNteGuideArticle(slug);
  if (!article) notFound();

  return (
    <>
      <JsonLd data={buildWikiGuidePageJsonLd(article, GUIDE_CFG)} />
      <NteShell activeNav="guides" breadcrumbLabel={article.title}>
        <WikiGuideArticleView
          article={article}
          backHref="/nte/guides"
          backLabel="All NTE Guides"
        />
      </NteShell>
    </>
  );
}
