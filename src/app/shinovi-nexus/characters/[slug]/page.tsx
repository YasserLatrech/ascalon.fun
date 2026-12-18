import React from 'react';
import type { Metadata } from 'next';
import { SHINOVI_NEXUS_DATASET } from '@/di/container';
import { buildStandardWikiUnitMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaUnitDetailPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;

export function generateStaticParams() {
  return SHINOVI_NEXUS_DATASET.units.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const unit = SHINOVI_NEXUS_DATASET.units.find((u) => u.slug === slug);
  return buildStandardWikiUnitMetadata(SHINOVI_NEXUS_DATASET, unit, slug);
}

export default async function ShinoviNexusUnitDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StandardGachaUnitDetailPage dataset={SHINOVI_NEXUS_DATASET} slug={slug} />;
}
