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
  title: 'Silver Palace Characters List (20 Units) — Factions & Reactors',
  description:
    'All 20 Silver Palace characters: factions in Silvernia, Combat Styles, Reactor Attributes (Ignis, Glacies, Fulmen, Gravitas, Alba, Radiatio, Ferrugo), and launch tiers.',
  path: '/silver-palace/characters',
  ogImage: SILVER_PALACE_GAME.bannerUrl,
  ogImageAlt: 'Silver Palace Characters & Factions Database',
  type: 'website',
  keywords: [
    'Silver Palace characters',
    'Silver Palace factions',
    'Silver Palace Cinderella',
    'Silver Palace The Detective',
    'Silver Palace Tinsley Morgane',
  ],
});

const ROLE_GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'Striker DPS', label: 'Striker', badgeClass: 'bg-amber-400 text-slate-950' },
  { id: 'Resonance DPS', label: 'Resonance', badgeClass: 'bg-orange-400 text-slate-950' },
  { id: 'Combat Support', label: 'Support', badgeClass: 'bg-sky-400 text-slate-950' },
  { id: 'Break Suppressor', label: 'Break', badgeClass: 'bg-rose-400 text-slate-950' },
  { id: 'Survival & Healing', label: 'Sustain', badgeClass: 'bg-emerald-400 text-slate-950' },
  { id: 'Flex / Unconfirmed', label: 'Flex', badgeClass: 'bg-slate-400 text-slate-950' },
];

const ATTRIBUTE_TAG_STYLE: Record<string, string> = {
  Ignis: 'bg-orange-500/85 text-white border border-orange-200/40',
  Glacies: 'bg-cyan-400/90 text-slate-950 border border-cyan-100/40',
  Fulmen: 'bg-violet-500/85 text-white border border-violet-300/40',
  Gravitas: 'bg-amber-400/90 text-slate-950 border border-amber-100/40',
  Alba: 'bg-slate-200/90 text-slate-950 border border-white/40',
  Radiatio: 'bg-yellow-300/90 text-slate-950 border border-yellow-100/40',
  Ferrugo: 'bg-emerald-500/85 text-slate-950 border border-emerald-200/40',
  Variable: 'bg-slate-700/90 text-slate-100 border border-white/20',
};

const ATTRIBUTE_GRADIENT: Record<string, string> = {
  Ignis: 'from-orange-950 via-red-950 to-slate-950',
  Glacies: 'from-cyan-950 via-slate-900 to-slate-950',
  Fulmen: 'from-violet-950 via-indigo-950 to-slate-950',
  Gravitas: 'from-amber-950 via-stone-900 to-slate-950',
  Alba: 'from-slate-700 via-slate-900 to-slate-950',
  Radiatio: 'from-yellow-950 via-amber-950 to-slate-950',
  Ferrugo: 'from-emerald-950 via-teal-950 to-slate-950',
  Variable: 'from-slate-800 via-slate-900 to-slate-950',
};

export default function SilverPalaceCharactersPage() {
  const items: ReadonlyArray<VisualBoardItem> = SILVER_PALACE_CHARACTERS.map((char) => ({
    slug: char.slug,
    name: char.name,
    group: char.role,
    tag: char.attribute,
    tagClass: ATTRIBUTE_TAG_STYLE[char.attribute],
    shortRole: `${char.betaTier} · ${char.faction}`,
    portraitUrl: char.portraitUrl,
    fullArtUrl: char.fullArtUrl,
    accentGradient: ATTRIBUTE_GRADIENT[char.attribute],
    summary: char.summary,
    detailHref: `/silver-palace/characters/${char.slug}`,
    meta: [
      { label: 'Tier', value: char.betaTier },
      { label: 'Attribute', value: char.attribute },
      { label: 'Combat Style', value: char.role },
      { label: 'Faction', value: char.faction },
    ],
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        url: `${SITE_URL}/silver-palace/characters`,
        name: 'Silver Palace Playable Characters & Factions Database',
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Silver Palace Wiki', path: '/silver-palace' },
        { name: 'Characters (20)', path: '/silver-palace/characters' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SilverPalaceShell activeNav="characters" breadcrumbLabel="Characters">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/silver-palace-wiki-hero.webp"
            bannerAlt="Silver Palace Characters"
            title="Silver Palace Characters"
            badge={`${SILVER_PALACE_CHARACTERS.length} Units`}
            badgeClass="bg-amber-400 text-slate-950"
            metaNote="Grouped by Combat Style"
            objectPositionClass="object-[50%_20%]"
          />

          <VisualTierBoard
            groups={ROLE_GROUPS}
            items={items}
            filterLabel="All Attributes"
            searchPlaceholder="Search unit..."
          />
        </div>
      </SilverPalaceShell>
    </>
  );
}
