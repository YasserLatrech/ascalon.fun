import React from 'react';
import type { Metadata } from 'next';
import { MONSTER_STRIKE_DATASET } from '@/di/container';
import { buildStandardWikiTierListMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaTierListPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiTierListMetadata(MONSTER_STRIKE_DATASET);

export default function MonsterStrikeTierListRoute() {
  return <StandardGachaTierListPage dataset={MONSTER_STRIKE_DATASET} />;
}
