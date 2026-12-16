import React from 'react';
import type { Metadata } from 'next';
import { FATE_GRAND_ORDER_DATASET } from '@/di/container';
import { buildStandardWikiHubMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaHubPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiHubMetadata(FATE_GRAND_ORDER_DATASET);

export default function FateGrandOrderHubRoute() {
  return <StandardGachaHubPage dataset={FATE_GRAND_ORDER_DATASET} />;
}
