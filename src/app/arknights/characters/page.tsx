import React from 'react';
import type { Metadata } from 'next';
import { ARKNIGHTS_DATASET } from '@/di/container';
import { buildStandardWikiCharactersMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCharactersPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCharactersMetadata(ARKNIGHTS_DATASET);

export default function ArknightsCharactersRoute() {
  return <StandardGachaCharactersPage dataset={ARKNIGHTS_DATASET} />;
}
