import React from 'react';
import type { Metadata } from 'next';
import { BANG_DREAM_ON_DATASET } from '@/di/container';
import { buildStandardWikiHubMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaHubPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiHubMetadata(BANG_DREAM_ON_DATASET);

export default function BangDreamOnHubRoute() {
  return <StandardGachaHubPage dataset={BANG_DREAM_ON_DATASET} />;
}
