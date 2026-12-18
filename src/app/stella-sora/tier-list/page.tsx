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
import { StellaSoraShell } from '@/components/StellaSoraShell';
import { STELLA_SORA_CHARACTERS, STELLA_SORA_GAME } from '@/di/container';
import type { StellaSoraElement } from '@/domain/stella-sora';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Stella Sora Tier List â€” All 41 Trekkers Ranked SS to D',
  description:
    'Stella Sora Main Trekker Tier List across all 41 Trekkers: SS (Firstlight Noya, Fuyuka), S (Chitose, Shia, Nazuna, Nazuka, Sparkla, Chaton, Karin, Allie), A, B, C, and D.',
  path: '/stella-sora/tier-list',
  ogImage: STELLA_SORA_GAME.bannerUrl,
  ogImageAlt: 'Stella Sora Trekker Tier List',
  type: 'article',
  keywords: ['Stella Sora tier list', 'Firstlight Noya', 'Fuyuka', 'Chitose', 'Yostar'],
});

const TIER_GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'SS', label: 'SS', badgeClass: 'bg-rose-500 text-white' },
  { id: 'S', label: 'S', badgeClass: 'bg-amber-400 text-slate-950' },
  { id: 'A', label: 'A', badgeClass: 'bg-emerald-400 text-slate-950' },
  { id: 'B', label: 'B', badgeClass: 'bg-sky-400 text-slate-950' },
  { id: 'C', label: 'C', badgeClass: 'bg-indigo-400 text-slate-950' },
  { id: 'D', label: 'D', badgeClass: 'bg-slate-400 text-slate-950' },
];

const ELEMENT_BADGES: Record<StellaSoraElement, string> = {
  Light: 'bg-amber-500/20 text-amber-300 border border-amber-400/40',
  Fire: 'bg-rose-500/20 text-rose-300 border border-rose-400/40',
  Water: 'bg-sky-500/20 text-sky-300 border border-sky-400/40',
  Earth: 'bg-yellow-500/20 text-yellow-300 border border-yellow-400/40',
  Wind: 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40',
  Dark: 'bg-purple-500/20 text-purple-300 border border-purple-400/40',
};

export default function StellaSoraTierListPage() {
  const boardItems: VisualBoardItem[] = STELLA_SORA_CHARACTERS.map((ch) => ({
    slug: ch.slug,
    name: ch.name,
    group: ch.tier,
    tag: ch.element,
    tagClass: ELEMENT_BADGES[ch.element],
    shortRole: ch.shortRole,
    portraitUrl: ch.portraitUrl,
    summary: ch.summary,
    detailHref: `/stella-sora/characters/${ch.slug}`,
    meta: [
      { label: 'Tier', value: `${ch.tier} Tier` },
      { label: 'Rarity', value: ch.rarity ?? '5â˜…' },
      { label: 'Element', value: ch.element },
      { label: 'Role', value: ch.role },
      { label: 'Range', value: ch.attackType },
    ],
  }));

  const jsonLd = buildGameTierListJsonLd({
    gameName: 'Stella Sora',
    wikiTitle: 'Stella Sora Wiki',
    hubPath: '/stella-sora',
    path: '/stella-sora/tier-list',
    breadcrumbLabel: 'Tier List',
    headline: 'Stella Sora Live Trekker Tier List â€” 41 Units',
    description:
      'Stella Sora Main Trekker Tier List across all 41 Trekkers: SS (Firstlight Noya, Fuyuka), S (Chitose, Shia, Nazuna, Nazuka, Sparkla, Chaton, Karin, Allie), A, B, C, and D.',
    imageUrl: STELLA_SORA_GAME.bannerUrl,
    rankedItems: STELLA_SORA_CHARACTERS.map((ch) => ({
      name: ch.name,
      tier: ch.tier,
      detailHref: `/stella-sora/characters/${ch.slug}`,
    })),
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <StellaSoraShell activeNav="tier-list" breadcrumbLabel="Trekker Tier List">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/stella-sora-wiki-hero.webp"
            bannerAlt="Stella Sora Tier List"
            title="Stella Sora Trekker Tier List"
            metaNote="41 Trekkers (25 5â˜… + 16 4â˜…) ranked by Star Tower & boss clear efficiency. Tap any portrait to zoom."
            objectPositionClass="object-center"
          />

          <VisualTierBoard
            groups={TIER_GROUPS}
            items={boardItems}
            filterLabel="All Elements"
            searchPlaceholder="Search Trekker..."
            summaryHeading="Stella Sora Trekker Evaluations (41 Ranked)"
            faqs={buildGameTierListFaqs(
              'Stella Sora',
              STELLA_SORA_CHARACTERS.map((ch) => ({ name: ch.name, tier: ch.tier }))
            )}
          />
        </div>
      </StellaSoraShell>
    </>
  );
}
