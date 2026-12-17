import React from 'react';
import type { Metadata } from 'next';
import { PIXEL_HEROES_DATASET } from '@/di/container';
import { buildStandardWikiRerollMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaRerollPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiRerollMetadata(PIXEL_HEROES_DATASET);

export default function PixelHeroesRerollRoute() {
  return <StandardGachaRerollPage dataset={PIXEL_HEROES_DATASET} />;
}
