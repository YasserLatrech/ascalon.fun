import React from 'react';
import type { Metadata } from 'next';
import { WIZARDRY_DAPHNE_DATASET } from '@/di/container';
import { buildStandardWikiTeamsMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTeamsPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTeamsMetadata(WIZARDRY_DAPHNE_DATASET);

export default function WizardryDaphneTeamsRoute() {
  return <StandardGachaTeamsPage dataset={WIZARDRY_DAPHNE_DATASET} />;
}
