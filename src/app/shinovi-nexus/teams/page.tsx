import React from 'react';
import type { Metadata } from 'next';
import { SHINOVI_NEXUS_DATASET } from '@/di/container';
import { buildStandardWikiTeamsMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTeamsPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTeamsMetadata(SHINOVI_NEXUS_DATASET);

export default function ShinoviNexusTeamsRoute() {
  return <StandardGachaTeamsPage dataset={SHINOVI_NEXUS_DATASET} />;
}
