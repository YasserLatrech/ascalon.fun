import React from 'react';
import type { Metadata } from 'next';
import { SHIRONEKO_PROJECT_DATASET } from '@/di/container';
import { buildStandardWikiUnitMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaUnitDetailPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;

export function generateStaticParams() {
  return SHIRONEKO_PROJECT_DATASET.units.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const unit = SHIRONEKO_PROJECT_DATASET.units.find((u) => u.slug === slug);
  return buildStandardWikiUnitMetadata(SHIRONEKO_PROJECT_DATASET, unit, slug);
}

export default async function ShironekoProjectUnitDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StandardGachaUnitDetailPage dataset={SHIRONEKO_PROJECT_DATASET} slug={slug} />;
}
