import React from 'react';
import type { Metadata } from 'next';
import { MONSTER_STRIKE_DATASET } from '@/di/container';
import { buildStandardWikiTeamsMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTeamsPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTeamsMetadata(MONSTER_STRIKE_DATASET);

export default function MonsterStrikeTeamsRoute() {
  return <StandardGachaTeamsPage dataset={MONSTER_STRIKE_DATASET} />;
}
