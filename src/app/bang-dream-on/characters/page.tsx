import React from 'react';
import type { Metadata } from 'next';
import { BANG_DREAM_ON_DATASET } from '@/di/container';
import { buildStandardWikiCharactersMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCharactersPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCharactersMetadata(BANG_DREAM_ON_DATASET);

export default function BangDreamOnCharactersRoute() {
  return <StandardGachaCharactersPage dataset={BANG_DREAM_ON_DATASET} />;
}
