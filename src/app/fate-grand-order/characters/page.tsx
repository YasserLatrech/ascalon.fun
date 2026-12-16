import React from 'react';
import type { Metadata } from 'next';
import { FATE_GRAND_ORDER_DATASET } from '@/di/container';
import { buildStandardWikiCharactersMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCharactersPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCharactersMetadata(FATE_GRAND_ORDER_DATASET);

export default function FateGrandOrderCharactersRoute() {
  return <StandardGachaCharactersPage dataset={FATE_GRAND_ORDER_DATASET} />;
}
