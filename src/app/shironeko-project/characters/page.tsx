import React from 'react';
import type { Metadata } from 'next';
import { SHIRONEKO_PROJECT_DATASET } from '@/di/container';
import { buildStandardWikiCharactersMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCharactersPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCharactersMetadata(SHIRONEKO_PROJECT_DATASET);

export default function ShironekoProjectCharactersRoute() {
  return <StandardGachaCharactersPage dataset={SHIRONEKO_PROJECT_DATASET} />;
}
