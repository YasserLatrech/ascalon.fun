import React from 'react';
import type { Metadata } from 'next';
import { SHINOVI_NEXUS_DATASET } from '@/di/container';
import { buildStandardWikiTierListMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTierListPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTierListMetadata(SHINOVI_NEXUS_DATASET);

export default function ShinoviNexusTierListRoute() {
  return <StandardGachaTierListPage dataset={SHINOVI_NEXUS_DATASET} />;
}
