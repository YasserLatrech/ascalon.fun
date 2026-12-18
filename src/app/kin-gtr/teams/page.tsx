import React from 'react';
import type { Metadata } from 'next';
import { KIN_GTR_DATASET } from '@/di/container';
import { buildStandardWikiTeamsMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTeamsPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTeamsMetadata(KIN_GTR_DATASET);

export default function KinGtrTeamsRoute() {
  return <StandardGachaTeamsPage dataset={KIN_GTR_DATASET} />;
}
