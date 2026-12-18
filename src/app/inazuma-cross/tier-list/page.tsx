import React from 'react';
import type { Metadata } from 'next';
import { INAZUMA_CROSS_DATASET } from '@/di/container';
import { buildStandardWikiTierListMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTierListPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTierListMetadata(INAZUMA_CROSS_DATASET);

export default function InazumaCrossTierListRoute() {
  return <StandardGachaTierListPage dataset={INAZUMA_CROSS_DATASET} />;
}
