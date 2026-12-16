import React from 'react';
import type { Metadata } from 'next';
import { BLUE_ARCHIVE_DATASET } from '@/di/container';
import { buildStandardWikiRerollMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaRerollPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiRerollMetadata(BLUE_ARCHIVE_DATASET);

export default function BlueArchiveRerollRoute() {
  return <StandardGachaRerollPage dataset={BLUE_ARCHIVE_DATASET} />;
}
