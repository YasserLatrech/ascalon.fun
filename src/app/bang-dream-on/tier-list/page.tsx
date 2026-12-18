import React from 'react';
import type { Metadata } from 'next';
import { BANG_DREAM_ON_DATASET } from '@/di/container';
import { buildStandardWikiTierListMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTierListPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTierListMetadata(BANG_DREAM_ON_DATASET);

export default function BangDreamOnTierListRoute() {
  return <StandardGachaTierListPage dataset={BANG_DREAM_ON_DATASET} />;
}
