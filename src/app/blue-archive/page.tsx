import React from 'react';
import type { Metadata } from 'next';
import { BLUE_ARCHIVE_DATASET } from '@/di/container';
import { buildStandardWikiHubMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaHubPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiHubMetadata(BLUE_ARCHIVE_DATASET);

export default function BlueArchiveHubRoute() {
  return <StandardGachaHubPage dataset={BLUE_ARCHIVE_DATASET} />;
}
