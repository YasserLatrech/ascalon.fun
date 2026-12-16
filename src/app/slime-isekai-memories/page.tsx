import React from 'react';
import type { Metadata } from 'next';
import { SLIME_ISEKAI_MEMORIES_DATASET } from '@/di/container';
import { buildStandardWikiHubMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaHubPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiHubMetadata(SLIME_ISEKAI_MEMORIES_DATASET);

export default function SlimeIsekaiMemoriesHubRoute() {
  return <StandardGachaHubPage dataset={SLIME_ISEKAI_MEMORIES_DATASET} />;
}
