import React from 'react';
import type { Metadata } from 'next';
import { G_GENERATION_ETERNAL_DATASET } from '@/di/container';
import { buildStandardWikiUnitMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaUnitDetailPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;

export function generateStaticParams() {
  return G_GENERATION_ETERNAL_DATASET.units.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const unit = G_GENERATION_ETERNAL_DATASET.units.find((u) => u.slug === slug);
  return buildStandardWikiUnitMetadata(G_GENERATION_ETERNAL_DATASET, unit, slug);
}

export default async function GGenerationEternalUnitDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StandardGachaUnitDetailPage dataset={G_GENERATION_ETERNAL_DATASET} slug={slug} />;
}
