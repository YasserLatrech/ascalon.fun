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
import { StellaSoraShell } from '@/components/StellaSoraShell';
import { STELLA_SORA_CHARACTERS, STELLA_SORA_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: `Stella Sora Trekkers Directory (All ${STELLA_SORA_CHARACTERS.length} Units)`,
  description: `Complete Stella Sora roster of all ${STELLA_SORA_CHARACTERS.length} playable Trekkers (25 5â˜… + 16 4â˜…) organized by Element (Light, Fire, Water, Earth, Wind, Dark), Roles, and Builds.`,
  path: '/stella-sora/characters',
  ogImage: STELLA_SORA_GAME.bannerUrl,
  ogImageAlt: 'Stella Sora Trekkers Directory',
  type: 'website',
  keywords: ['Stella Sora characters', 'Stella Sora Trekkers', 'Firstlight Noya', 'Fuyuka', 'Chitose'],
});

const ELEMENT_GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'Light', label: 'Light', badgeClass: 'bg-amber-300 text-slate-950' },
  { id: 'Fire', label: 'Fire', badgeClass: 'bg-rose-500 text-white' },
  { id: 'Water', label: 'Water', badgeClass: 'bg-sky-400 text-slate-950' },
  { id: 'Earth', label: 'Earth', badgeClass: 'bg-yellow-400 text-slate-950' },
  { id: 'Wind', label: 'Wind', badgeClass: 'bg-emerald-400 text-slate-950' },
  { id: 'Dark', label: 'Dark', badgeClass: 'bg-purple-400 text-slate-950' },
];

const RARITY_BADGES: Record<string, string> = {
  '5â˜…': 'bg-amber-400/90 text-slate-950 border border-amber-200/40',
  '4â˜…': 'bg-violet-500/85 text-white border border-violet-300/40',
};

export default function StellaSoraCharactersPage() {
  const items: ReadonlyArray<VisualBoardItem> = STELLA_SORA_CHARACTERS.map((ch) => {
    const rarity = ch.rarity ?? '5â˜…';
    return {
      slug: ch.slug,
      name: ch.name,
      group: ch.element,
      tag: rarity,
      tagClass: RARITY_BADGES[rarity],
      shortRole: `${ch.tier} Â· ${ch.role} Â· ${ch.attackType}`,
      portraitUrl: ch.portraitUrl,
      summary: ch.summary,
      detailHref: `/stella-sora/characters/${ch.slug}`,
      meta: [
        { label: 'Tier', value: `${ch.tier} Tier` },
        { label: 'Rarity', value: rarity },
        { label: 'Element', value: ch.element },
        { label: 'Role', value: ch.role },
        { label: 'Range', value: ch.attackType },
      ],
    };
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'CollectionPage',
        url: `${SITE_URL}/stella-sora/characters`,
        name: `Stella Sora All ${STELLA_SORA_CHARACTERS.length} Trekkers Directory`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Stella Sora Wiki', path: '/stella-sora' },
        { name: 'Trekkers', path: '/stella-sora/characters' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <StellaSoraShell activeNav="characters" breadcrumbLabel="All Trekkers">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/stella-sora-wiki-hero.webp"
            bannerAlt="Stella Sora Trekkers Directory"
            title={`Stella Sora All ${STELLA_SORA_CHARACTERS.length} Trekkers`}
            metaNote="All 25 5â˜… and 16 4â˜… playable Trekkers grouped by Element. Filter by rarity or search builds."
            objectPositionClass="object-center"
          />

          <VisualTierBoard
            groups={ELEMENT_GROUPS}
            items={items}
            filterLabel="All Rarities"
            searchPlaceholder="Search Trekker, role, element..."
          />
        </div>
      </StellaSoraShell>
    </>
  );
}
