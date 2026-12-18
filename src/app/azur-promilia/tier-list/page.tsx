import React from 'react';
import type { Metadata } from 'next';
import {
  buildGameTierListFaqs,
  buildGameTierListJsonLd,
  buildPageMetadata,
} from '@/application/seo.service';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import {
  VisualTierBoard,
  type VisualBoardGroup,
  type VisualBoardItem,
} from '@/components/macro/VisualTierBoard';
import { AZUR_PROMILIA_CHARACTERS, AZUR_PROMILIA_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Tier List (22 Characters Â· V1.0)',
  description:
    'Azur Promilia Version 1.0 character tier list (Dec 15, 2026): SS Tier-0 (Tushan Xiaoyu, Rubina, Protagonist), S Tier-1 (Casbel, Luruka, Morwyn, Metsa), plus A, B & C units.',
  path: '/azur-promilia/tier-list',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia Version 1.0 Tier List',
  type: 'article',
  keywords: [
    'Azur Promilia tier list',
    'Azur Promilia reroll',
    'Azur Promilia Tushan Xiaoyu',
    'Azur Promilia Rubina Shalle',
  ],
});

const GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'SS', label: 'SS', badgeClass: 'bg-rose-500 text-white' },
  { id: 'S', label: 'S', badgeClass: 'bg-emerald-400 text-slate-950' },
  { id: 'A', label: 'A', badgeClass: 'bg-sky-400 text-slate-950' },
  { id: 'B', label: 'B', badgeClass: 'bg-indigo-400 text-slate-950' },
  { id: 'C', label: 'C', badgeClass: 'bg-slate-600 text-white' },
];

const ELEMENT_TAG_STYLE: Record<string, string> = {
  Wind: 'bg-emerald-400/90 text-slate-950 border border-emerald-100/40',
  Water: 'bg-sky-400/90 text-slate-950 border border-sky-100/40',
  Wood: 'bg-lime-400/90 text-slate-950 border border-lime-100/40',
  Fire: 'bg-orange-500/85 text-white border border-orange-200/40',
  Thunder: 'bg-violet-500/85 text-white border border-violet-300/40',
  Light: 'bg-yellow-300/90 text-slate-950 border border-yellow-100/40',
  Dark: 'bg-purple-500/85 text-white border border-purple-300/40',
  Earth: 'bg-amber-400/90 text-slate-950 border border-amber-100/40',
  None: 'bg-slate-200/90 text-slate-950 border border-white/40',
};

export default function AzurPromiliaTierListPage() {
  const items: ReadonlyArray<VisualBoardItem> = AZUR_PROMILIA_CHARACTERS.map((char) => ({
    slug: char.slug,
    name: char.name,
    group: char.tier,
    tag: char.element,
    tagClass: ELEMENT_TAG_STYLE[char.element],
    shortRole: char.shortRole,
    portraitUrl: char.portraitUrl,
    summary: char.summary,
    detailHref: `/azur-promilia/characters/${char.slug}`,
    meta: [
      { label: 'Tier', value: char.tier },
      {
        label: 'Elements',
        value: char.secondaryElement ? `${char.element} / ${char.secondaryElement}` : char.element,
      },
      { label: 'Role', value: char.role },
      { label: 'JP Name', value: char.jpName },
    ],
  }));

  const jsonLd = buildGameTierListJsonLd({
    gameName: 'Azur Promilia',
    wikiTitle: 'Azur Promilia Wiki',
    hubPath: '/azur-promilia',
    path: '/azur-promilia/tier-list',
    breadcrumbLabel: 'Tier List (22)',
    headline: 'Azur Promilia Version 1.0 Character Tier List (22 Units)',
    description:
      'Azur Promilia Version 1.0 character tier list: SS Tier-0 (Tushan Xiaoyu, Rubina, Protagonist), S Tier-1 (Casbel, Luruka, Morwyn, Metsa), plus A, B & C units.',
    imageUrl: AZUR_PROMILIA_GAME.bannerUrl,
    rankedItems: AZUR_PROMILIA_CHARACTERS.map((char) => ({
      name: char.name,
      tier: char.tier,
      detailHref: `/azur-promilia/characters/${char.slug}`,
    })),
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="tier-list" breadcrumbLabel="Tier List">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/azur-promilia-wiki-hero.webp"
            bannerAlt="Azur Promilia"
            title="Azur Promilia V1.0 Tier List"
            badge={`${AZUR_PROMILIA_CHARACTERS.length} Units`}
            badgeClass="bg-emerald-400 text-slate-950"
            metaNote="Tap icon for kit & elements"
            objectPositionClass="object-[48%_18%]"
          />

          <VisualTierBoard
            groups={GROUPS}
            items={items}
            filterLabel="All Elements"
            searchPlaceholder="Search unit, role, JP..."
            summaryHeading="Azur Promilia V1.0 Meta Evaluations (22 Units)"
            faqs={buildGameTierListFaqs(
              'Azur Promilia',
              AZUR_PROMILIA_CHARACTERS.map((char) => ({ name: char.name, tier: char.tier }))
            )}
          />
        </div>
      </AzurPromiliaShell>
    </>
  );
}
