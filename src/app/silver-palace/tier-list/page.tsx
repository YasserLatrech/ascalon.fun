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
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import {
  VisualTierBoard,
  type VisualBoardGroup,
  type VisualBoardItem,
} from '@/components/macro/VisualTierBoard';
import { SILVER_PALACE_CHARACTERS, SILVER_PALACE_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Silver Palace Tier List (CBT2 Beta) — Best Characters & Roles',
  description:
    'Silver Palace beta tier list: T0 Cinderella, Red Rose, The Detective, Rex; T0.5 Bentham & Gucia; and T1 Faction supports (Argos, Alf, Firtho, Gratia) ranked ahead of Dec 14 launch.',
  path: '/silver-palace/tier-list',
  ogImage: SILVER_PALACE_GAME.bannerUrl,
  ogImageAlt: 'Silver Palace CBT2 Beta Tier List',
  type: 'article',
  keywords: [
    'Silver Palace tier list',
    'Silver Palace best characters',
    'Silver Palace Cinderella tier',
    'Silver Palace Red Rose',
  ],
});

const GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'T0', label: 'T0', badgeClass: 'bg-amber-400 text-slate-950' },
  { id: 'T0.5', label: 'T0.5', badgeClass: 'bg-sky-400 text-slate-950' },
  { id: 'T1', label: 'T1', badgeClass: 'bg-slate-400 text-slate-950' },
];

const ATTRIBUTE_TAG_STYLE: Record<string, string> = {
  Ignis: 'bg-orange-500/85 text-white border border-orange-200/40',
  Glacies: 'bg-cyan-400/90 text-slate-950 border border-cyan-100/40',
  Fulmen: 'bg-violet-500/85 text-white border border-violet-300/40',
  Gravitas: 'bg-amber-400/90 text-slate-950 border border-amber-100/40',
  Alba: 'bg-slate-200/90 text-slate-950 border border-white/40',
  Radiatio: 'bg-yellow-300/90 text-slate-950 border border-yellow-100/40',
  Variable: 'bg-slate-700/90 text-slate-100 border border-white/20',
};

const ATTRIBUTE_GRADIENT: Record<string, string> = {
  Ignis: 'from-orange-950 via-red-950 to-slate-950',
  Glacies: 'from-cyan-950 via-slate-900 to-slate-950',
  Fulmen: 'from-violet-950 via-indigo-950 to-slate-950',
  Gravitas: 'from-amber-950 via-stone-900 to-slate-950',
  Alba: 'from-slate-700 via-slate-900 to-slate-950',
  Radiatio: 'from-yellow-950 via-amber-950 to-slate-950',
  Variable: 'from-slate-800 via-slate-900 to-slate-950',
};

export default function SilverPalaceTierListPage() {
  const items: ReadonlyArray<VisualBoardItem> = SILVER_PALACE_CHARACTERS.map((char) => ({
    slug: char.slug,
    name: char.name,
    group: char.betaTier,
    tag: char.attribute,
    tagClass: ATTRIBUTE_TAG_STYLE[char.attribute],
    shortRole: char.shortRole || char.role,
    portraitUrl: char.portraitUrl,
    fullArtUrl: char.fullArtUrl,
    accentGradient: ATTRIBUTE_GRADIENT[char.attribute],
    summary: char.summary,
    meta: [
      { label: 'Beta Tier', value: char.betaTier },
      { label: 'Attribute', value: char.attribute },
      { label: 'Style', value: char.role },
      { label: 'Faction', value: char.faction },
    ],
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Silver Palace CBT2 Beta Tier List & Character Power Rankings',
        url: `${SITE_URL}/silver-palace/tier-list`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Silver Palace Wiki', path: '/silver-palace' },
        { name: 'Beta Tier List', path: '/silver-palace/tier-list' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SilverPalaceShell activeNav="tier-list" breadcrumbLabel="Tier List">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="video"
            bannerUrl={SILVER_PALACE_GAME.bannerUrl}
            bannerAlt="Silver Palace"
            title="Silver Palace Beta Tier List"
            badge={`${SILVER_PALACE_CHARACTERS.length} CBT2 Units`}
            badgeClass="bg-amber-400 text-slate-950"
            metaNote="Tap unit for kit & full art"
            objectPositionClass="object-[50%_20%]"
          />

          <VisualTierBoard
            groups={GROUPS}
            items={items}
            filterLabel="All Attributes"
            searchPlaceholder="Search unit..."
          />
        </div>
      </SilverPalaceShell>
    </>
  );
}
