import React from 'react';
import type { Metadata } from 'next';
import { PUZZLE_AND_DRAGONS_DATASET } from '@/di/container';
import { buildStandardWikiHubMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaHubPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiHubMetadata(PUZZLE_AND_DRAGONS_DATASET);

export default function PuzzleAndDragonsHubRoute() {
  return <StandardGachaHubPage dataset={PUZZLE_AND_DRAGONS_DATASET} />;
}
