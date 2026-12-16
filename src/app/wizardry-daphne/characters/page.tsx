import React from 'react';
import type { Metadata } from 'next';
import { WIZARDRY_DAPHNE_DATASET } from '@/di/container';
import { buildStandardWikiCharactersMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCharactersPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCharactersMetadata(WIZARDRY_DAPHNE_DATASET);

export default function WizardryDaphneCharactersRoute() {
  return <StandardGachaCharactersPage dataset={WIZARDRY_DAPHNE_DATASET} />;
}
