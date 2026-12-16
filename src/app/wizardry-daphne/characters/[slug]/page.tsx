import React from 'react';
import type { Metadata } from 'next';
import { WIZARDRY_DAPHNE_DATASET } from '@/di/container';
import { buildStandardWikiUnitMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaUnitDetailPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;

export function generateStaticParams() {
  return WIZARDRY_DAPHNE_DATASET.units.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const unit = WIZARDRY_DAPHNE_DATASET.units.find((u) => u.slug === slug);
  return buildStandardWikiUnitMetadata(WIZARDRY_DAPHNE_DATASET, unit, slug);
}

export default async function WizardryDaphneUnitDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StandardGachaUnitDetailPage dataset={WIZARDRY_DAPHNE_DATASET} slug={slug} />;
}
