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
import { StellaSoraShell } from '@/components/StellaSoraShell';
import {
  STELLA_SORA_GAME,
  STELLA_SORA_GUIDE_ARTICLES,
  getStellaSoraGuideArticle,
} from '@/di/container';

export const revalidate = 300;

const GUIDE_CFG: GuidePageConfig = {
  gameName: 'Stella Sora',
  wikiTitle: 'Stella Sora Wiki',
  hubPath: '/stella-sora',
  guidesPath: '/stella-sora/guides',
  fallbackBannerUrl: STELLA_SORA_GAME.bannerUrl,
};

export function generateStaticParams() {
  return STELLA_SORA_GUIDE_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildWikiGuidePageMetadata(getStellaSoraGuideArticle(slug), GUIDE_CFG);
}

export default async function StellaSoraGuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getStellaSoraGuideArticle(slug);
  if (!article) notFound();

  return (
    <>
      <JsonLd data={buildWikiGuidePageJsonLd(article, GUIDE_CFG)} />
      <StellaSoraShell activeNav="guides" breadcrumbLabel={article.title}>
        <WikiGuideArticleView
          article={article}
          backHref="/stella-sora/guides"
          backLabel="All Stella Sora Guides"
        />
      </StellaSoraShell>
    </>
  );
}
