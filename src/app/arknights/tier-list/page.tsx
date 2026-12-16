import React from 'react';
import type { Metadata } from 'next';
import { ARKNIGHTS_DATASET } from '@/di/container';
import { buildStandardWikiTierListMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTierListPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTierListMetadata(ARKNIGHTS_DATASET);

export default function ArknightsTierListRoute() {
  return <StandardGachaTierListPage dataset={ARKNIGHTS_DATASET} />;
}
