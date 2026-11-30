import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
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
  title: 'Arknights: Endfield Tier List (35 Operators · AppMedia Sync)',
  description:
    'Live Arknights: Endfield operator tier list synced with AppMedia rankings: SSS Tier-0 (Su, Lino, Okugi), SS+ Tier-1 (Minho, Tiphros, Zhuang Fangyi, Tangtang, Last Rite, Xaihi), plus all SS, S, A & B operators.',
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
      { label: 'JP Name', value: op.jpName },
    ],
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Arknights: Endfield Live Operator Tier List (35 Operators)',
        url: `${SITE_URL}/arknights-endfield/tier-list`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Arknights: Endfield Wiki', path: '/arknights-endfield' },
        { name: 'Tier List (35)', path: '/arknights-endfield/tier-list' },
      ]),
    ],
  };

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
            badge={`${ENDFIELD_OPERATORS.length} Operators · AppMedia Sync`}
            badgeClass="bg-yellow-400 text-slate-950"
            metaNote="Tap icon for skills & weapon"
            objectPositionClass="object-[50%_22%]"
          />

          <VisualTierBoard
            groups={GROUPS}
            items={items}
            filterLabel="All Elements"
            searchPlaceholder="Search operator, class, JP..."
          />
        </div>
      </EndfieldShell>
    </>
  );
}
