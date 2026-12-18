import React from 'react';
import type { Metadata } from 'next';
import { SHINOVI_NEXUS_DATASET } from '@/di/container';
import { buildStandardWikiCodesMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCodesPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCodesMetadata(SHINOVI_NEXUS_DATASET);

export default function ShinoviNexusCodesRoute() {
  return <StandardGachaCodesPage dataset={SHINOVI_NEXUS_DATASET} />;
}
