import React from 'react';
import type { Metadata } from 'next';
import { FATE_GRAND_ORDER_DATASET } from '@/di/container';
import { buildStandardWikiRerollMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaRerollPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiRerollMetadata(FATE_GRAND_ORDER_DATASET);

export default function FateGrandOrderRerollRoute() {
  return <StandardGachaRerollPage dataset={FATE_GRAND_ORDER_DATASET} />;
}
