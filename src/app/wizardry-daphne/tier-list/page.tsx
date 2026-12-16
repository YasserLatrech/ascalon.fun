import React from 'react';
import type { Metadata } from 'next';
import { WIZARDRY_DAPHNE_DATASET } from '@/di/container';
import { buildStandardWikiTierListMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTierListPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTierListMetadata(WIZARDRY_DAPHNE_DATASET);

export default function WizardryDaphneTierListRoute() {
  return <StandardGachaTierListPage dataset={WIZARDRY_DAPHNE_DATASET} />;
}
