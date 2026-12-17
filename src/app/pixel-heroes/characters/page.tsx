import React from 'react';
import type { Metadata } from 'next';
import { PIXEL_HEROES_DATASET } from '@/di/container';
import { buildStandardWikiCharactersMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCharactersPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCharactersMetadata(PIXEL_HEROES_DATASET);

export default function PixelHeroesCharactersRoute() {
  return <StandardGachaCharactersPage dataset={PIXEL_HEROES_DATASET} />;
}
