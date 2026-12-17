import React from 'react';
import type { Metadata } from 'next';
import { PIXEL_HEROES_DATASET } from '@/di/container';
import { buildStandardWikiTierListMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTierListPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTierListMetadata(PIXEL_HEROES_DATASET);

export default function PixelHeroesTierListRoute() {
  return <StandardGachaTierListPage dataset={PIXEL_HEROES_DATASET} />;
}
