import React from 'react';
import type { Metadata } from 'next';
import { BANG_DREAM_ON_DATASET } from '@/di/container';
import { buildStandardWikiCodesMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCodesPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCodesMetadata(BANG_DREAM_ON_DATASET);

export default function BangDreamOnCodesRoute() {
  return <StandardGachaCodesPage dataset={BANG_DREAM_ON_DATASET} />;
}
