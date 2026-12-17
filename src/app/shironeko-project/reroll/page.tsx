import React from 'react';
import type { Metadata } from 'next';
import { SHIRONEKO_PROJECT_DATASET } from '@/di/container';
import { buildStandardWikiRerollMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaRerollPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiRerollMetadata(SHIRONEKO_PROJECT_DATASET);

export default function ShironekoProjectRerollRoute() {
  return <StandardGachaRerollPage dataset={SHIRONEKO_PROJECT_DATASET} />;
}
