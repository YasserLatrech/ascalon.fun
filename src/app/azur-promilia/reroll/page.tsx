import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import {
  GachaGuideView,
  type GachaRerollDetailRow,
} from '@/components/macro/GachaGuideView';
import { type VisualBoardGroup, type VisualBoardItem } from '@/components/macro/VisualTierBoard';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  AZUR_PROMILIA_CHARACTERS,
  AZUR_PROMILIA_GACHA_SPECS,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_REROLL_ENTRIES,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Reroll Tier List & Best Starting Banner',
  description:
    'Azur Promilia V1.0 reroll guide: SS Tushan Xiaoyu + Maple stopping line, Peach Blossom Pact limited banner priority & no-50/50 starter picks.',
  path: '/azur-promilia/reroll',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia Reroll Tier List',
  type: 'article',
  keywords: [
    'Azur Promilia reroll tier list',
    'Azur Promilia Tushan Xiaoyu reroll',
    'Azur Promilia best starting banner',
  ],
});

const REROLL_GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'SS', label: 'SS', badgeClass: 'bg-rose-500 text-white' },
  { id: 'S', label: 'S', badgeClass: 'bg-amber-400 text-slate-950' },
  { id: 'A', label: 'A', badgeClass: 'bg-sky-400 text-slate-950' },
  { id: 'B', label: 'B', badgeClass: 'bg-emerald-400 text-slate-950' },
];

export default function AzurPromiliaRerollPage() {
  const charMap = new Map(AZUR_PROMILIA_CHARACTERS.map((c) => [c.slug, c]));
  const tushan = charMap.get('tushan-xiaoyu');
  const maple = charMap.get('maple');

  const items: VisualBoardItem[] = [];
  const detailRows: GachaRerollDetailRow[] = [];

  for (const entry of AZUR_PROMILIA_REROLL_ENTRIES) {
    const ch = charMap.get(entry.slug);
    if (!ch) continue;
    items.push({
      slug: ch.slug,
      name: ch.name,
      group: entry.tier,
      tag: ch.element,
      shortRole: `${ch.tier} Meta Â· ${ch.role}`,
      portraitUrl: ch.portraitUrl,
      summary: `${entry.note} ${ch.summary}`,
      detailHref: `/azur-promilia/characters/${ch.slug}`,
    });
    detailRows.push({
      slug: ch.slug,
      name: ch.name,
      tier: entry.tier,
      role: `${ch.tier} Meta Â· ${ch.element} ${ch.role}`,
      portraitUrl: ch.portraitUrl,
      href: `/azur-promilia/characters/${ch.slug}`,
      note: entry.note,
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Azur Promilia V1.0 Reroll Tier List & Stopping Line',
        url: `${SITE_URL}/azur-promilia/reroll`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Azur Promilia Wiki', path: '/azur-promilia' },
        { name: 'Reroll Guide', path: '/azur-promilia/reroll' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="reroll" breadcrumbLabel="Reroll Guide">
        <GachaGuideView
          eyebrow="Azur Promilia Â· V1.0"
          title="Azur Promilia Reroll Tier List & Best Starting Banner"
          updatedAt={AZUR_PROMILIA_GAME.updatedAt}
          eyecatchUrl="/banners/games/azur-promilia-wiki-hero.webp"
          eyecatchAlt="Azur Promilia Reroll Tier List"
          eyecatchObjectPosition="object-[35%_center]"
          intro="Complete V1.0 reroll priority and starting banner guide for Azur Promilia: target Tushan Xiaoyu on Peach Blossom Pact (90-pull No-50/50 guarantee), pair Maple for Wind/SP resonance, and pick optimal Standard 5â˜… selector units."
          gachaBanners={[
            {
              id: 'peach-blossom-pact',
              title: 'Peach Blossom Pact (Limited Banner)',
              href: '/azur-promilia/characters/tushan-xiaoyu',
              bannerUrl: '/banners/gacha/azur-promilia/peach-blossom-pact.webp',
              rating: 'â˜…â˜…â˜…â˜…â˜… #1 Reroll Banner',
              badge: '90 Pity Â· Zero 50/50',
              period: 'V1.0 Launch Featured Window',
              featuredName: 'Tushan Xiaoyu (SS Wind/Light Assault)',
              featuredHref: '/azur-promilia/characters/tushan-xiaoyu',
              featuredIconUrl: tushan?.portraitUrl,
              note: 'Spend Limited Destiny Observations here first for guaranteed featured 5â˜… Tushan Xiaoyu.',
            },
            {
              id: 'maple-wind-partner',
              title: 'Wind Resonance Rate-Up Partner',
              href: '/azur-promilia/characters/maple',
              bannerUrl: '/banners/gacha/azur-promilia/maple-wind-partner.webp',
              rating: 'â˜…â˜…â˜…â˜…â˜† Duo Synergy',
              badge: 'SP & Wind Support',
              period: 'V1.0 Companion Setup',
              featuredName: 'Maple (Wind / Fire Support)',
              featuredHref: '/azur-promilia/characters/maple',
              featuredIconUrl: maple?.portraitUrl,
              note: 'Top partner alongside Tushan Xiaoyu for rapid Wind/Light Sigil cycling.',
            },
          ]}
          recommendTitle="Ideal Reroll Stopping Line"
          recommendPoints={[
            {
              highlight: 'Target #1 Tushan Xiaoyu:',
              text: 'Securing SS-tier Tushan Xiaoyu is the fastest path to clearing V1.0 endgame & Homeland loops.',
            },
            {
              highlight: 'Zero 50/50 Safety Net:',
              text: AZUR_PROMILIA_GACHA_SPECS.characterBanner,
            },
            {
              highlight: 'Standard Selector Fallback:',
              text: 'Pull any single S-tier starter (Rubina, Shalle, Luruka, or Morwyn) early and claim missing coverage via the 50/200 selectors.',
            },
          ]}
          pityHeaders={['Banner', 'Hard Pity', 'Rule', 'Selector Milestone']}
          pityRows={[
            ['Peach Blossom Pact (Destiny)', '90 Pulls', 'No 50/50 Â· Guaranteed Tushan Xiaoyu', 'First 5â˜… guaranteed featured'],
            ['Order Observation (Standard)', 'Standard Pool', 'Beginner 30 pulls for 24 tickets', 'Free 5â˜… Selector at 50 & 200 pulls'],
          ]}
          rerollTitle="V1.0 Reroll Tier List & Target Verdicts"
          rerollGroups={REROLL_GROUPS}
          rerollItems={items}
          rerollDetailRows={detailRows}
        />
      </AzurPromiliaShell>
    </>
  );
}
