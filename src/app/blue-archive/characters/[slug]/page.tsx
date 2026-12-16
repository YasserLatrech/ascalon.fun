import React from 'react';
import type { Metadata } from 'next';
import { BLUE_ARCHIVE_DATASET } from '@/di/container';
import { buildStandardWikiUnitMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaUnitDetailPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;

export function generateStaticParams() {
  return BLUE_ARCHIVE_DATASET.units.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const unit = BLUE_ARCHIVE_DATASET.units.find((u) => u.slug === slug);
  return buildStandardWikiUnitMetadata(BLUE_ARCHIVE_DATASET, unit, slug);
}

export default async function BlueArchiveUnitDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StandardGachaUnitDetailPage dataset={BLUE_ARCHIVE_DATASET} slug={slug} />;
}
