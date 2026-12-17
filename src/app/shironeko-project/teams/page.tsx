import React from 'react';
import type { Metadata } from 'next';
import { SHIRONEKO_PROJECT_DATASET } from '@/di/container';
import { buildStandardWikiTeamsMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTeamsPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTeamsMetadata(SHIRONEKO_PROJECT_DATASET);

export default function ShironekoProjectTeamsRoute() {
  return <StandardGachaTeamsPage dataset={SHIRONEKO_PROJECT_DATASET} />;
}
