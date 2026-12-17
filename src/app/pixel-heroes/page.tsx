import React from 'react';
import type { Metadata } from 'next';
import { PIXEL_HEROES_DATASET } from '@/di/container';
import { buildStandardWikiHubMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaHubPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiHubMetadata(PIXEL_HEROES_DATASET);

export default function PixelHeroesHubRoute() {
  return <StandardGachaHubPage dataset={PIXEL_HEROES_DATASET} />;
}
