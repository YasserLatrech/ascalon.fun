import React from 'react';
import type { Metadata } from 'next';
import { BANG_DREAM_ON_DATASET } from '@/di/container';
import { buildStandardWikiUnitMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaUnitDetailPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;

export function generateStaticParams() {
  return BANG_DREAM_ON_DATASET.units.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const unit = BANG_DREAM_ON_DATASET.units.find((u) => u.slug === slug);
  return buildStandardWikiUnitMetadata(BANG_DREAM_ON_DATASET, unit, slug);
}

export default async function BangDreamOnUnitDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StandardGachaUnitDetailPage dataset={BANG_DREAM_ON_DATASET} slug={slug} />;
}
