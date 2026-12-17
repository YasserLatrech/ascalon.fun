import React from 'react';
import type { Metadata } from 'next';
import { MONSTER_STRIKE_DATASET } from '@/di/container';
import { buildStandardWikiCodesMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaCodesPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiCodesMetadata(MONSTER_STRIKE_DATASET);

export default function MonsterStrikeCodesRoute() {
  return <StandardGachaCodesPage dataset={MONSTER_STRIKE_DATASET} />;
}
