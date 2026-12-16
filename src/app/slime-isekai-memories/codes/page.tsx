import React from 'react';
import type { Metadata } from 'next';
import { SLIME_ISEKAI_MEMORIES_DATASET } from '@/di/container';
import { buildStandardWikiCodesMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCodesPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCodesMetadata(SLIME_ISEKAI_MEMORIES_DATASET);

export default function SlimeIsekaiMemoriesCodesRoute() {
  return <StandardGachaCodesPage dataset={SLIME_ISEKAI_MEMORIES_DATASET} />;
}
