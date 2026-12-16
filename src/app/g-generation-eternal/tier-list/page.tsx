import React from 'react';
import type { Metadata } from 'next';
import { G_GENERATION_ETERNAL_DATASET } from '@/di/container';
import { buildStandardWikiTierListMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTierListPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTierListMetadata(G_GENERATION_ETERNAL_DATASET);

export default function GGenerationEternalTierListRoute() {
  return <StandardGachaTierListPage dataset={G_GENERATION_ETERNAL_DATASET} />;
}
