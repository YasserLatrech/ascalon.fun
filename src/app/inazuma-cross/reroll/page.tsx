import React from 'react';
import type { Metadata } from 'next';
import { INAZUMA_CROSS_DATASET } from '@/di/container';
import { buildStandardWikiRerollMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaRerollPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiRerollMetadata(INAZUMA_CROSS_DATASET);

export default function InazumaCrossRerollRoute() {
  return <StandardGachaRerollPage dataset={INAZUMA_CROSS_DATASET} />;
}
