import React from 'react';
import type { Metadata } from 'next';
import { G_GENERATION_ETERNAL_DATASET } from '@/di/container';
import { buildStandardWikiCharactersMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCharactersPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCharactersMetadata(G_GENERATION_ETERNAL_DATASET);

export default function GGenerationEternalCharactersRoute() {
  return <StandardGachaCharactersPage dataset={G_GENERATION_ETERNAL_DATASET} />;
}
