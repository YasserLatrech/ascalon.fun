import React from 'react';
import type { Metadata } from 'next';
import { BLUE_ARCHIVE_DATASET } from '@/di/container';
import { buildStandardWikiCharactersMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCharactersPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCharactersMetadata(BLUE_ARCHIVE_DATASET);

export default function BlueArchiveCharactersRoute() {
  return <StandardGachaCharactersPage dataset={BLUE_ARCHIVE_DATASET} />;
}
