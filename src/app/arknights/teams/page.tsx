import React from 'react';
import type { Metadata } from 'next';
import { ARKNIGHTS_DATASET } from '@/di/container';
import { buildStandardWikiTeamsMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTeamsPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTeamsMetadata(ARKNIGHTS_DATASET);

export default function ArknightsTeamsRoute() {
  return <StandardGachaTeamsPage dataset={ARKNIGHTS_DATASET} />;
}
