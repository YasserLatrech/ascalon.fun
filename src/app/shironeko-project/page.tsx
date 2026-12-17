import React from 'react';
import type { Metadata } from 'next';
import { SHIRONEKO_PROJECT_DATASET } from '@/di/container';
import { buildStandardWikiHubMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaHubPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiHubMetadata(SHIRONEKO_PROJECT_DATASET);

export default function ShironekoProjectHubRoute() {
  return <StandardGachaHubPage dataset={SHIRONEKO_PROJECT_DATASET} />;
}
