import React from 'react';
import type { Metadata } from 'next';
import { G_GENERATION_ETERNAL_DATASET } from '@/di/container';
import { buildStandardWikiRerollMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaRerollPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiRerollMetadata(G_GENERATION_ETERNAL_DATASET);

export default function GGenerationEternalRerollRoute() {
  return <StandardGachaRerollPage dataset={G_GENERATION_ETERNAL_DATASET} />;
}
