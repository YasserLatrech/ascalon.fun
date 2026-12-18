import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';
import {
  VisualTierBoard,
  type VisualBoardGroup,
  type VisualBoardItem,
} from '@/components/macro/VisualTierBoard';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import { NteShell } from '@/components/NteShell';
import { NTE_CHARACTERS, NTE_GAME } from '@/di/container';
import type { NteTier } from '@/domain/nte';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: `NTE Characters Directory (All ${NTE_CHARACTERS.length} Espers) â€” Ver 1.4 Roster`,
  description: `Complete NTE (Neverness to Everness) database of all ${NTE_CHARACTERS.length} playable Espers organized by Anomaly Element (Phase, Curse, Spirit, Dark, Light), Roles, and Arc Discs.`,
  path: '/nte/characters',
  ogImage: NTE_GAME.bannerUrl,
  ogImageAlt: 'NTE All Playable Espers Directory',
  type: 'website',
  keywords: ['NTE characters list', 'Neverness to Everness Espers', 'NTE Anomaly elements', 'Akane Rin'],
});

const ELEMENT_GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'Phase', label: 'Phase', badgeClass: 'bg-sky-400 text-slate-950' },
  { id: 'Curse', label: 'Curse', badgeClass: 'bg-purple-400 text-slate-950' },
  { id: 'Spirit', label: 'Spirit', badgeClass: 'bg-emerald-400 text-slate-950' },
  { id: 'Dark', label: 'Dark', badgeClass: 'bg-rose-500 text-white' },
  { id: 'Light', label: 'Light', badgeClass: 'bg-amber-300 text-slate-950' },
];

const TIER_BADGES: Record<NteTier, string> = {
  SS: 'bg-rose-500/85 text-white border border-rose-300/40',
  S: 'bg-amber-400/90 text-slate-950 border border-amber-200/40',
  A: 'bg-emerald-400/90 text-slate-950 border border-emerald-200/40',
  B: 'bg-sky-400/90 text-slate-950 border border-sky-200/40',
};

export default function NteCharactersPage() {
  const items: ReadonlyArray<VisualBoardItem> = NTE_CHARACTERS.map((ch) => ({
    slug: ch.slug,
    name: ch.name,
    group: ch.element,
    tag: `${ch.tier} Tier`,
    tagClass: TIER_BADGES[ch.tier],
    shortRole: ch.shortRole,
    portraitUrl: ch.portraitUrl,
    fullArtUrl: ch.fullArtUrl,
    summary: ch.summary,
    detailHref: `/nte/characters/${ch.slug}`,
    meta: [
      { label: 'Tier', value: `${ch.tier} Tier` },
      { label: 'Anomaly', value: ch.element },
      { label: 'Arc Disc', value: ch.arcDisc },
      { label: 'Role', value: ch.role },
    ],
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'CollectionPage',
        url: `${SITE_URL}/nte/characters`,
        name: `NTE All ${NTE_CHARACTERS.length} Playable Espers Directory`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'NTE Wiki', path: '/nte' },
        { name: 'Characters', path: '/nte/characters' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <NteShell activeNav="characters" breadcrumbLabel="All Espers">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/nte-wiki-hero.webp"
            bannerAlt="NTE Characters Directory"
            title={`NTE All ${NTE_CHARACTERS.length} Playable Espers`}
            metaNote={`Complete Ver 1.4 Esper directory grouped by Anomaly element. Tap any portrait to inspect full art or open build details.`}
            objectPositionClass="object-center"
          />

          <VisualTierBoard
            groups={ELEMENT_GROUPS}
            items={items}
            filterLabel="All Tiers"
            searchPlaceholder="Search Esper, Anomaly, Arc Disc..."
          />
        </div>
      </NteShell>
    </>
  );
}
