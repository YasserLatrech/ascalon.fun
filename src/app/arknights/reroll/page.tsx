import React from 'react';
import type { Metadata } from 'next';
import { ARKNIGHTS_DATASET } from '@/di/container';
import { buildStandardWikiRerollMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaRerollPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiRerollMetadata(ARKNIGHTS_DATASET);

export default function ArknightsRerollRoute() {
  return <StandardGachaRerollPage dataset={ARKNIGHTS_DATASET} />;
}
