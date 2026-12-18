import React from 'react';
import type { Metadata } from 'next';
import { INAZUMA_CROSS_DATASET } from '@/di/container';
import { buildStandardWikiCodesMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCodesPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCodesMetadata(INAZUMA_CROSS_DATASET);

export default function InazumaCrossCodesRoute() {
  return <StandardGachaCodesPage dataset={INAZUMA_CROSS_DATASET} />;
}
