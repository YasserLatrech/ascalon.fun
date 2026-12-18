import React from 'react';
import type { Metadata } from 'next';
import { INAZUMA_CROSS_DATASET } from '@/di/container';
import { buildStandardWikiCharactersMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCharactersPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCharactersMetadata(INAZUMA_CROSS_DATASET);

export default function InazumaCrossCharactersRoute() {
  return <StandardGachaCharactersPage dataset={INAZUMA_CROSS_DATASET} />;
}
