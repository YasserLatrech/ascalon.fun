import React from 'react';
import type { Metadata } from 'next';
import { MONSTER_STRIKE_DATASET } from '@/di/container';
import { buildStandardWikiRerollMetadata } from '@/application/gacha-wiki-seo.service';
import { StandardGachaRerollPage } from '@/components/macro/StandardGachaPages';

export const revalidate = 300;
export const metadata: Metadata = buildStandardWikiRerollMetadata(MONSTER_STRIKE_DATASET);

export default function MonsterStrikeRerollRoute() {
  return <StandardGachaRerollPage dataset={MONSTER_STRIKE_DATASET} />;
}
