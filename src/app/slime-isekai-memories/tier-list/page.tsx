import React from 'react';
import type { Metadata } from 'next';
import { SLIME_ISEKAI_MEMORIES_DATASET } from '@/di/container';
import { buildStandardWikiTierListMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTierListPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTierListMetadata(SLIME_ISEKAI_MEMORIES_DATASET);

export default function SlimeIsekaiMemoriesTierListRoute() {
  return <StandardGachaTierListPage dataset={SLIME_ISEKAI_MEMORIES_DATASET} />;
}
