import React from 'react';
import type { Metadata } from 'next';
import { BLUE_ARCHIVE_DATASET } from '@/di/container';
import { buildStandardWikiTierListMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTierListPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTierListMetadata(BLUE_ARCHIVE_DATASET);

export default function BlueArchiveTierListRoute() {
  return <StandardGachaTierListPage dataset={BLUE_ARCHIVE_DATASET} />;
}
