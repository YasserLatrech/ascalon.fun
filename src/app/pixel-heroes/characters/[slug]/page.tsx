import React from 'react';
import type { Metadata } from 'next';
import { PIXEL_HEROES_DATASET } from '@/di/container';
import { buildStandardWikiUnitMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaUnitDetailPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;

export function generateStaticParams() {
  return PIXEL_HEROES_DATASET.units.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const unit = PIXEL_HEROES_DATASET.units.find((u) => u.slug === slug);
  return buildStandardWikiUnitMetadata(PIXEL_HEROES_DATASET, unit, slug);
}

export default async function PixelHeroesUnitDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StandardGachaUnitDetailPage dataset={PIXEL_HEROES_DATASET} slug={slug} />;
}
