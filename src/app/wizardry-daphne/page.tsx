import React from 'react';
import type { Metadata } from 'next';
import { WIZARDRY_DAPHNE_DATASET } from '@/di/container';
import { buildStandardWikiHubMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaHubPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiHubMetadata(WIZARDRY_DAPHNE_DATASET);

export default function WizardryDaphneHubRoute() {
  return <StandardGachaHubPage dataset={WIZARDRY_DAPHNE_DATASET} />;
}
