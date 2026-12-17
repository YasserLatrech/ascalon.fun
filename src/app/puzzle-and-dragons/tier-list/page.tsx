import React from 'react';
import type { Metadata } from 'next';
import { PUZZLE_AND_DRAGONS_DATASET } from '@/di/container';
import { buildStandardWikiTierListMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTierListPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTierListMetadata(PUZZLE_AND_DRAGONS_DATASET);

export default function PuzzleAndDragonsTierListRoute() {
  return <StandardGachaTierListPage dataset={PUZZLE_AND_DRAGONS_DATASET} />;
}
