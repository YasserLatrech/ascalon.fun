import React from 'react';
import type { Metadata } from 'next';
import { INAZUMA_CROSS_DATASET } from '@/di/container';
import { buildStandardWikiTeamsMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTeamsPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTeamsMetadata(INAZUMA_CROSS_DATASET);

export default function InazumaCrossTeamsRoute() {
  return <StandardGachaTeamsPage dataset={INAZUMA_CROSS_DATASET} />;
}
