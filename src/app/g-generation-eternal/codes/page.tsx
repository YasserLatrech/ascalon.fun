import React from 'react';
import type { Metadata } from 'next';
import { G_GENERATION_ETERNAL_DATASET } from '@/di/container';
import { buildStandardWikiCodesMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCodesPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCodesMetadata(G_GENERATION_ETERNAL_DATASET);

export default function GGenerationEternalCodesRoute() {
  return <StandardGachaCodesPage dataset={G_GENERATION_ETERNAL_DATASET} />;
}
