import React from 'react';
import type { Metadata } from 'next';
import { FATE_GRAND_ORDER_DATASET } from '@/di/container';
import { buildStandardWikiCodesMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCodesPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCodesMetadata(FATE_GRAND_ORDER_DATASET);

export default function FateGrandOrderCodesRoute() {
  return <StandardGachaCodesPage dataset={FATE_GRAND_ORDER_DATASET} />;
}
