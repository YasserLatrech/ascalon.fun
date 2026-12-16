import React from 'react';
import type { Metadata } from 'next';
import { FATE_GRAND_ORDER_DATASET } from '@/di/container';
import { buildStandardWikiUnitMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaUnitDetailPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;

export function generateStaticParams() {
  return FATE_GRAND_ORDER_DATASET.units.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const unit = FATE_GRAND_ORDER_DATASET.units.find((u) => u.slug === slug);
  return buildStandardWikiUnitMetadata(FATE_GRAND_ORDER_DATASET, unit, slug);
}

export default async function FateGrandOrderUnitDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StandardGachaUnitDetailPage dataset={FATE_GRAND_ORDER_DATASET} slug={slug} />;
}
