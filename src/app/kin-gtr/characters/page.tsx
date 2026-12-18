import React from 'react';
import type { Metadata } from 'next';
import { KIN_GTR_DATASET } from '@/di/container';
import { buildStandardWikiCharactersMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCharactersPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCharactersMetadata(KIN_GTR_DATASET);

export default function KinGtrCharactersRoute() {
  return <StandardGachaCharactersPage dataset={KIN_GTR_DATASET} />;
}
