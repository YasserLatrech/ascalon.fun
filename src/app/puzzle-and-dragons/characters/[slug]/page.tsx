import React from 'react';
import type { Metadata } from 'next';
import { PUZZLE_AND_DRAGONS_DATASET } from '@/di/container';
import { buildStandardWikiUnitMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaUnitDetailPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;

export function generateStaticParams() {
  return PUZZLE_AND_DRAGONS_DATASET.units.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const unit = PUZZLE_AND_DRAGONS_DATASET.units.find((u) => u.slug === slug);
  return buildStandardWikiUnitMetadata(PUZZLE_AND_DRAGONS_DATASET, unit, slug);
}

export default async function PuzzleAndDragonsUnitDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StandardGachaUnitDetailPage dataset={PUZZLE_AND_DRAGONS_DATASET} slug={slug} />;
}
