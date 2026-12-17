import React from 'react';
import type { Metadata } from 'next';
import { PUZZLE_AND_DRAGONS_DATASET } from '@/di/container';
import { buildStandardWikiCharactersMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCharactersPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCharactersMetadata(PUZZLE_AND_DRAGONS_DATASET);

export default function PuzzleAndDragonsCharactersRoute() {
  return <StandardGachaCharactersPage dataset={PUZZLE_AND_DRAGONS_DATASET} />;
}
