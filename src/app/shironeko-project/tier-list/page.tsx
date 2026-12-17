import React from 'react';
import type { Metadata } from 'next';
import { SHIRONEKO_PROJECT_DATASET } from '@/di/container';
import { buildStandardWikiTierListMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTierListPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTierListMetadata(SHIRONEKO_PROJECT_DATASET);

export default function ShironekoProjectTierListRoute() {
  return <StandardGachaTierListPage dataset={SHIRONEKO_PROJECT_DATASET} />;
}
