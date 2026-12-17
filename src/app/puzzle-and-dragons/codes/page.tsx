import React from 'react';
import type { Metadata } from 'next';
import { PUZZLE_AND_DRAGONS_DATASET } from '@/di/container';
import { buildStandardWikiCodesMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCodesPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCodesMetadata(PUZZLE_AND_DRAGONS_DATASET);

export default function PuzzleAndDragonsCodesRoute() {
  return <StandardGachaCodesPage dataset={PUZZLE_AND_DRAGONS_DATASET} />;
}
