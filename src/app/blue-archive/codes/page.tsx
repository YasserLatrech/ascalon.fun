import React from 'react';
import type { Metadata } from 'next';
import { BLUE_ARCHIVE_DATASET } from '@/di/container';
import { buildStandardWikiCodesMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCodesPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCodesMetadata(BLUE_ARCHIVE_DATASET);

export default function BlueArchiveCodesRoute() {
  return <StandardGachaCodesPage dataset={BLUE_ARCHIVE_DATASET} />;
}
