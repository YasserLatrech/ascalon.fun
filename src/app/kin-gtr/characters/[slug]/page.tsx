import React from 'react';
import type { Metadata } from 'next';
import { KIN_GTR_DATASET } from '@/di/container';
import { buildStandardWikiUnitMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaUnitDetailPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;

export function generateStaticParams() {
  return KIN_GTR_DATASET.units.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const unit = KIN_GTR_DATASET.units.find((u) => u.slug === slug);
  return buildStandardWikiUnitMetadata(KIN_GTR_DATASET, unit, slug);
}

export default async function KinGtrUnitDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StandardGachaUnitDetailPage dataset={KIN_GTR_DATASET} slug={slug} />;
}
