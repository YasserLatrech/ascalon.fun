import React from 'react';
import type { Metadata } from 'next';
import { SLIME_ISEKAI_MEMORIES_DATASET } from '@/di/container';
import { buildStandardWikiTeamsMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTeamsPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTeamsMetadata(SLIME_ISEKAI_MEMORIES_DATASET);

export default function SlimeIsekaiMemoriesTeamsRoute() {
  return <StandardGachaTeamsPage dataset={SLIME_ISEKAI_MEMORIES_DATASET} />;
}
