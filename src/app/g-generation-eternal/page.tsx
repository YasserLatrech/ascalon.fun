import React from 'react';
import type { Metadata } from 'next';
import { G_GENERATION_ETERNAL_DATASET } from '@/di/container';
import { buildStandardWikiHubMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaHubPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiHubMetadata(G_GENERATION_ETERNAL_DATASET);

export default function GGenerationEternalHubRoute() {
  return <StandardGachaHubPage dataset={G_GENERATION_ETERNAL_DATASET} />;
}
