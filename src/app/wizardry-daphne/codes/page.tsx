import React from 'react';
import type { Metadata } from 'next';
import { WIZARDRY_DAPHNE_DATASET } from '@/di/container';
import { buildStandardWikiCodesMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCodesPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCodesMetadata(WIZARDRY_DAPHNE_DATASET);

export default function WizardryDaphneCodesRoute() {
  return <StandardGachaCodesPage dataset={WIZARDRY_DAPHNE_DATASET} />;
}
