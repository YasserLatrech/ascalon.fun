import React from 'react';
import type { Metadata } from 'next';
import { FATE_GRAND_ORDER_DATASET } from '@/di/container';
import { buildStandardWikiTierListMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTierListPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTierListMetadata(FATE_GRAND_ORDER_DATASET);

export default function FateGrandOrderTierListRoute() {
  return <StandardGachaTierListPage dataset={FATE_GRAND_ORDER_DATASET} />;
}
