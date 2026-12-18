import React from 'react';
import type { Metadata } from 'next';
import { KIN_GTR_DATASET } from '@/di/container';
import { buildStandardWikiCodesMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCodesPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCodesMetadata(KIN_GTR_DATASET);

export default function KinGtrCodesRoute() {
  return <StandardGachaCodesPage dataset={KIN_GTR_DATASET} />;
}
