import React from 'react';
import type { Metadata } from 'next';
import { PUZZLE_AND_DRAGONS_DATASET } from '@/di/container';
import { buildStandardWikiTeamsMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTeamsPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTeamsMetadata(PUZZLE_AND_DRAGONS_DATASET);

export default function PuzzleAndDragonsTeamsRoute() {
  return <StandardGachaTeamsPage dataset={PUZZLE_AND_DRAGONS_DATASET} />;
}
