import React from 'react';
import type { Metadata } from 'next';
import { INAZUMA_CROSS_DATASET } from '@/di/container';
import { buildStandardWikiUnitMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaUnitDetailPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;

export function generateStaticParams() {
  return INAZUMA_CROSS_DATASET.units.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const unit = INAZUMA_CROSS_DATASET.units.find((u) => u.slug === slug);
  return buildStandardWikiUnitMetadata(INAZUMA_CROSS_DATASET, unit, slug);
}

export default async function InazumaCrossUnitDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StandardGachaUnitDetailPage dataset={INAZUMA_CROSS_DATASET} slug={slug} />;
}
