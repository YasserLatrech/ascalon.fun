import React from 'react';
import type { Metadata } from 'next';
import { KIN_GTR_DATASET } from '@/di/container';
import { buildStandardWikiRerollMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaRerollPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiRerollMetadata(KIN_GTR_DATASET);

export default function KinGtrRerollRoute() {
  return <StandardGachaRerollPage dataset={KIN_GTR_DATASET} />;
}
