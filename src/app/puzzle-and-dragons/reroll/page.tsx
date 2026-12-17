import React from 'react';
import type { Metadata } from 'next';
import { PUZZLE_AND_DRAGONS_DATASET } from '@/di/container';
import { buildStandardWikiRerollMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaRerollPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiRerollMetadata(PUZZLE_AND_DRAGONS_DATASET);

export default function PuzzleAndDragonsRerollRoute() {
  return <StandardGachaRerollPage dataset={PUZZLE_AND_DRAGONS_DATASET} />;
}
