import React from 'react';
import type { Metadata } from 'next';
import { G_GENERATION_ETERNAL_DATASET } from '@/di/container';
import { buildStandardWikiTeamsMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTeamsPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTeamsMetadata(G_GENERATION_ETERNAL_DATASET);

export default function GGenerationEternalTeamsRoute() {
  return <StandardGachaTeamsPage dataset={G_GENERATION_ETERNAL_DATASET} />;
}
