import React from 'react';
import type { Metadata } from 'next';
import { MONSTER_STRIKE_DATASET } from '@/di/container';
import { buildStandardWikiHubMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaHubPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiHubMetadata(MONSTER_STRIKE_DATASET);

export default function MonsterStrikeHubRoute() {
  return <StandardGachaHubPage dataset={MONSTER_STRIKE_DATASET} />;
}
