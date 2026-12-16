import React from 'react';
import type { Metadata } from 'next';
import { ARKNIGHTS_DATASET } from '@/di/container';
import { buildStandardWikiHubMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaHubPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiHubMetadata(ARKNIGHTS_DATASET);

export default function ArknightsHubRoute() {
  return <StandardGachaHubPage dataset={ARKNIGHTS_DATASET} />;
}
