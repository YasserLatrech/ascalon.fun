import React from 'react';
import type { Metadata } from 'next';
import { SHINOVI_NEXUS_DATASET } from '@/di/container';
import { buildStandardWikiCharactersMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCharactersPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCharactersMetadata(SHINOVI_NEXUS_DATASET);

export default function ShinoviNexusCharactersRoute() {
  return <StandardGachaCharactersPage dataset={SHINOVI_NEXUS_DATASET} />;
}
