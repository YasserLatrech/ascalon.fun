import React from 'react';
import type { Metadata } from 'next';
import { SHIRONEKO_PROJECT_DATASET } from '@/di/container';
import { buildStandardWikiCodesMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCodesPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCodesMetadata(SHIRONEKO_PROJECT_DATASET);

export default function ShironekoProjectCodesRoute() {
  return <StandardGachaCodesPage dataset={SHIRONEKO_PROJECT_DATASET} />;
}
