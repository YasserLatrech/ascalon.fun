import React from 'react';
import type { Metadata } from 'next';
import {
  buildGameTierListFaqs,
  buildGameTierListJsonLd,
  buildPageMetadata,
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
import type { NteElement } from '@/domain/nte';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'NTE Tier List (Ver 1.4) â€” All 24 Espers Ranked SS to B',
  description:
    'NTE (Neverness to Everness) tier list covering all 24 playable Espers across SS (Akane Rin, Blackbird, Linko, Zankou, Iroi, Shinku, Lacrimosa, Esper Zero), S, A, and B.',
  path: '/nte/tier-list',
  ogImage: NTE_GAME.bannerUrl,
  ogImageAlt: 'NTE Ver 1.4 Esper Tier List',
  type: 'article',
  keywords: ['NTE tier list', 'Neverness to Everness best characters', 'Akane Rin', 'Lacrimosa'],
});

const TIER_GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'SS', label: 'SS', badgeClass: 'bg-rose-500 text-white' },
  { id: 'S', label: 'S', badgeClass: 'bg-amber-400 text-slate-950' },
  { id: 'A', label: 'A', badgeClass: 'bg-emerald-400 text-slate-950' },
  { id: 'B', label: 'B', badgeClass: 'bg-sky-400 text-slate-950' },
];

const ELEMENT_BADGES: Record<NteElement, string> = {
  Phase: 'bg-sky-500/20 text-sky-300 border border-sky-400/40',
  Curse: 'bg-purple-500/20 text-purple-300 border border-purple-400/40',
  Spirit: 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40',
  Dark: 'bg-rose-500/20 text-rose-300 border border-rose-400/40',
  Light: 'bg-amber-500/20 text-amber-300 border border-amber-400/40',
};

export default function NteTierListPage() {
  const boardItems: VisualBoardItem[] = NTE_CHARACTERS.map((ch) => ({
    slug: ch.slug,
    name: ch.name,
    group: ch.tier,
    tag: ch.element,
    tagClass: ELEMENT_BADGES[ch.element],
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

  const jsonLd = buildGameTierListJsonLd({
    gameName: 'NTE (Neverness to Everness)',
    wikiTitle: 'NTE Wiki',
    hubPath: '/nte',
    path: '/nte/tier-list',
    breadcrumbLabel: 'Tier List',
    headline: 'NTE (Neverness to Everness) Live Esper Tier List â€” 24 Units',
    description:
      'NTE (Neverness to Everness) tier list covering all 24 playable Espers across SS (Akane Rin, Blackbird, Linko, Zankou, Iroi, Shinku, Lacrimosa, Esper Zero), S, A, and B.',
    imageUrl: NTE_GAME.bannerUrl,
    rankedItems: NTE_CHARACTERS.map((ch) => ({
      name: ch.name,
      tier: ch.tier,
      detailHref: `/nte/characters/${ch.slug}`,
    })),
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <NteShell activeNav="tier-list" breadcrumbLabel="Esper Tier List">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/nte-wiki-hero.webp"
            bannerAlt="NTE Tier List"
            title="NTE Ver 1.4 Esper Tier List"
            metaNote="24 playable Espers ranked across Main DPS, Sub-DPS, and Esper Link Support utility. Tap any portrait to inspect full art."
            objectPositionClass="object-center"
          />

          <VisualTierBoard
            groups={TIER_GROUPS}
            items={boardItems}
            filterLabel="All Elements"
            searchPlaceholder="Search NTE Esper..."
            summaryHeading="NTE Ver 1.4 Esper Evaluations (24 Ranked)"
            faqs={buildGameTierListFaqs(
              'NTE (Neverness to Everness)',
              NTE_CHARACTERS.map((ch) => ({ name: ch.name, tier: ch.tier }))
            )}
          />
        </div>
      </NteShell>
    </>
  );
}
