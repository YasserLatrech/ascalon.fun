import React from 'react';
import type { Metadata } from 'next';
import { MONSTER_STRIKE_DATASET } from '@/di/container';
import { buildStandardWikiCharactersMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCharactersPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCharactersMetadata(MONSTER_STRIKE_DATASET);

export default function MonsterStrikeCharactersRoute() {
  return <StandardGachaCharactersPage dataset={MONSTER_STRIKE_DATASET} />;
}
