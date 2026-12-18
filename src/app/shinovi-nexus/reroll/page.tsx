import React from 'react';
import type { Metadata } from 'next';
import { SHINOVI_NEXUS_DATASET } from '@/di/container';
import { buildStandardWikiRerollMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaRerollPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiRerollMetadata(SHINOVI_NEXUS_DATASET);

export default function ShinoviNexusRerollRoute() {
  return <StandardGachaRerollPage dataset={SHINOVI_NEXUS_DATASET} />;
}
