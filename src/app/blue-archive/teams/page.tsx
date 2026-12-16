import React from 'react';
import type { Metadata } from 'next';
import { BLUE_ARCHIVE_DATASET } from '@/di/container';
import { buildStandardWikiTeamsMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTeamsPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTeamsMetadata(BLUE_ARCHIVE_DATASET);

export default function BlueArchiveTeamsRoute() {
  return <StandardGachaTeamsPage dataset={BLUE_ARCHIVE_DATASET} />;
}
