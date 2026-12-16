import React from 'react';
import type { Metadata } from 'next';
import { SLIME_ISEKAI_MEMORIES_DATASET } from '@/di/container';
import { buildStandardWikiUnitMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaUnitDetailPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;

export function generateStaticParams() {
  return SLIME_ISEKAI_MEMORIES_DATASET.units.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const unit = SLIME_ISEKAI_MEMORIES_DATASET.units.find((u) => u.slug === slug);
  return buildStandardWikiUnitMetadata(SLIME_ISEKAI_MEMORIES_DATASET, unit, slug);
}

export default async function SlimeIsekaiMemoriesUnitDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StandardGachaUnitDetailPage dataset={SLIME_ISEKAI_MEMORIES_DATASET} slug={slug} />;
}
