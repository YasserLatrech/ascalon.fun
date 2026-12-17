import React from 'react';
import type { Metadata } from 'next';
import {
  buildGameTierListFaqs,
  buildGameTierListJsonLd,
  buildPageMetadata,
} from '@/application/seo.service';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import { EndfieldShell } from '@/components/EndfieldShell';
import {
  VisualTierBoard,
  type VisualBoardGroup,
  type VisualBoardItem,
} from '@/components/macro/VisualTierBoard';
import { ENDFIELD_GAME, ENDFIELD_OPERATORS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Arknights: Endfield Tier List (36 Operators)',
  description:
    'Live Arknights: Endfield operator tier list: SSS Tier-0 (Su, Lino, Okugi), SS+ Tier-1 (Minho, Tiphros, Zhuang Fangyi, Tangtang, Last Rite, Xaihi), plus all SS, S, A & B operators.',
  path: '/arknights-endfield/tier-list',
  ogImage: ENDFIELD_GAME.bannerUrl,
  ogImageAlt: 'Arknights: Endfield Operator Tier List',
  type: 'article',
  keywords: [
    'Arknights Endfield tier list',
    'Arknights Endfield best operators',
    'Endfield Su Lino Okugi',
    'Endfield Laevatain',
  ],
});

const GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'SSS', label: 'SSS', badgeClass: 'bg-rose-500 text-white' },
  { id: 'SS+', label: 'SS+', badgeClass: 'bg-amber-400 text-slate-950' },
  { id: 'SS', label: 'SS', badgeClass: 'bg-yellow-400 text-slate-950' },
  { id: 'S', label: 'S', badgeClass: 'bg-sky-400 text-slate-950' },
  { id: 'A', label: 'A', badgeClass: 'bg-emerald-400 text-slate-950' },
  { id: 'B', label: 'B', badgeClass: 'bg-slate-400 text-slate-950' },
];

const ELEMENT_TAG_STYLE: Record<string, string> = {
  Heat: 'bg-orange-500/85 text-white border border-orange-300/40',
  Nature: 'bg-emerald-500/85 text-slate-950 border border-emerald-200/40',
  Cryo: 'bg-cyan-400/90 text-slate-950 border border-cyan-100/40',
  Electric: 'bg-yellow-400/90 text-slate-950 border border-yellow-100/40',
  Physical: 'bg-stone-300/90 text-slate-950 border border-white/40',
};

export default function EndfieldTierListPage() {
  const items: ReadonlyArray<VisualBoardItem> = ENDFIELD_OPERATORS.map((op) => ({
    slug: op.slug,
    name: op.name,
    group: op.tier,
    tag: op.element,
    tagClass: ELEMENT_TAG_STYLE[op.element],
    shortRole: op.shortRole,
    portraitUrl: op.portraitUrl,
    summary: op.summary,
    detailHref: `/arknights-endfield/operators/${op.slug}`,
    meta: [
      { label: 'Tier', value: op.tier },
      { label: 'Rarity', value: op.rarity },
      { label: 'Element', value: op.element },
      { label: 'Class', value: op.className },
      { label: 'Weapon', value: op.weapon },
    ],
  }));

  const jsonLd = buildGameTierListJsonLd({
    gameName: 'Arknights: Endfield',
    wikiTitle: 'Arknights: Endfield Wiki',
    hubPath: '/arknights-endfield',
    path: '/arknights-endfield/tier-list',
    breadcrumbLabel: 'Tier List (36)',
    headline: 'Arknights: Endfield Live Operator Tier List (36 Operators)',
    description:
      'Live Arknights: Endfield operator tier list: SSS Tier-0 (Su, Lino, Okugi), SS+ Tier-1 (Minho, Tiphros, Zhuang Fangyi, Tangtang, Last Rite, Xaihi), plus all SS, S, A & B operators.',
    imageUrl: ENDFIELD_GAME.bannerUrl,
    rankedItems: ENDFIELD_OPERATORS.map((op) => ({
      name: op.name,
      tier: op.tier,
      detailHref: `/arknights-endfield/operators/${op.slug}`,
    })),
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="tier-list" breadcrumbLabel="Tier List">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={ENDFIELD_GAME.bannerUrl}
            bannerAlt="Arknights: Endfield"
            title="Arknights: Endfield Tier List"
            badge={`${ENDFIELD_OPERATORS.length} Operators`}
            badgeClass="bg-yellow-400 text-slate-950"
            metaNote="Tap icon for skills & weapon"
            objectPositionClass="object-[50%_22%]"
          />

          <VisualTierBoard
            groups={GROUPS}
            items={items}
            filterLabel="All Elements"
            searchPlaceholder="Search operator, class, weapon..."
            summaryHeading="Endfield Operator Meta Evaluations (36 Ranked)"
            faqs={buildGameTierListFaqs(
              'Arknights: Endfield',
              ENDFIELD_OPERATORS.map((op) => ({ name: op.name, tier: op.tier }))
            )}
          />
        </div>
      </EndfieldShell>
    </>
  );
}
