import React from 'react';
import type { Metadata } from 'next';
import { SHINOVI_NEXUS_DATASET } from '@/di/container';
import { buildStandardWikiHubMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaHubPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiHubMetadata(SHINOVI_NEXUS_DATASET);

export default function ShinoviNexusHubRoute() {
  return <StandardGachaHubPage dataset={SHINOVI_NEXUS_DATASET} />;
}
