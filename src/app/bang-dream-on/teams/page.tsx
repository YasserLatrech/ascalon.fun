import React from 'react';
import type { Metadata } from 'next';
import { BANG_DREAM_ON_DATASET } from '@/di/container';
import { buildStandardWikiTeamsMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTeamsPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTeamsMetadata(BANG_DREAM_ON_DATASET);

export default function BangDreamOnTeamsRoute() {
  return <StandardGachaTeamsPage dataset={BANG_DREAM_ON_DATASET} />;
}
