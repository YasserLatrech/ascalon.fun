import React from 'react';
import type { Metadata } from 'next';
import { WIZARDRY_DAPHNE_DATASET } from '@/di/container';
import { buildStandardWikiRerollMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaRerollPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiRerollMetadata(WIZARDRY_DAPHNE_DATASET);

export default function WizardryDaphneRerollRoute() {
  return <StandardGachaRerollPage dataset={WIZARDRY_DAPHNE_DATASET} />;
}
