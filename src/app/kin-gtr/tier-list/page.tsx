import React from 'react';
import type { Metadata } from 'next';
import { KIN_GTR_DATASET } from '@/di/container';
import { buildStandardWikiTierListMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTierListPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTierListMetadata(KIN_GTR_DATASET);

export default function KinGtrTierListRoute() {
  return <StandardGachaTierListPage dataset={KIN_GTR_DATASET} />;
}
