import React from 'react';
import type { Metadata } from 'next';
import { FATE_GRAND_ORDER_DATASET } from '@/di/container';
import { buildStandardWikiTeamsMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTeamsPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTeamsMetadata(FATE_GRAND_ORDER_DATASET);

export default function FateGrandOrderTeamsRoute() {
  return <StandardGachaTeamsPage dataset={FATE_GRAND_ORDER_DATASET} />;
}
