import React from 'react';
import type { Metadata } from 'next';
import { BANG_DREAM_ON_DATASET } from '@/di/container';
import { buildStandardWikiRerollMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaRerollPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiRerollMetadata(BANG_DREAM_ON_DATASET);

export default function BangDreamOnRerollRoute() {
  return <StandardGachaRerollPage dataset={BANG_DREAM_ON_DATASET} />;
}
