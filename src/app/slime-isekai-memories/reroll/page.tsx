import React from 'react';
import type { Metadata } from 'next';
import { SLIME_ISEKAI_MEMORIES_DATASET } from '@/di/container';
import { buildStandardWikiRerollMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaRerollPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiRerollMetadata(SLIME_ISEKAI_MEMORIES_DATASET);

export default function SlimeIsekaiMemoriesRerollRoute() {
  return <StandardGachaRerollPage dataset={SLIME_ISEKAI_MEMORIES_DATASET} />;
}
