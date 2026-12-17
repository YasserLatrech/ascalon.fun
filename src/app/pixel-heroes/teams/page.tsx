import React from 'react';
import type { Metadata } from 'next';
import { PIXEL_HEROES_DATASET } from '@/di/container';
import { buildStandardWikiTeamsMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTeamsPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTeamsMetadata(PIXEL_HEROES_DATASET);

export default function PixelHeroesTeamsRoute() {
  return <StandardGachaTeamsPage dataset={PIXEL_HEROES_DATASET} />;
}
