import React from 'react';
import type { Metadata } from 'next';
import { KIN_GTR_DATASET } from '@/di/container';
import { buildStandardWikiHubMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaHubPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiHubMetadata(KIN_GTR_DATASET);

export default function KinGtrHubRoute() {
  return <StandardGachaHubPage dataset={KIN_GTR_DATASET} />;
}
