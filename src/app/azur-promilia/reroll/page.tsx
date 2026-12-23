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
import { buildStandardTierGroups } from '@/domain/tier-ranks';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Reroll Tier List & Best Starting Banner',
  description:
    'Azur Promilia V1.0 reroll guide: SS Minamoto Chiyo (Dec 17 – Jan 5 limited pickup), Rubina, Luruka, Morwyn & Metsa plus zero-50/50 Observations pity.',
  path: '/azur-promilia/reroll',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia Reroll Tier List',
  type: 'article',
  keywords: [
    'Azur Promilia reroll tier list',
    'Azur Promilia Minamoto Chiyo reroll',
    'Azur Promilia best starting banner',
  ],
});

const REROLL_GROUPS: ReadonlyArray<VisualBoardGroup> = buildStandardTierGroups(['SS', 'S', 'A', 'B']);

export default function AzurPromiliaRerollPage() {
  const charMap = new Map(AZUR_PROMILIA_CHARACTERS.map((c) => [c.slug, c]));
  const chiyo = charMap.get('minamoto-chiyo');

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
      shortRole: `${ch.tier} · ${ch.role}`,
      portraitUrl: ch.portraitUrl,
      summary: `${entry.note} ${ch.summary}`,
      detailHref: `/azur-promilia/characters/${ch.slug}`,
    });
    detailRows.push({
      slug: ch.slug,
      name: ch.name,
      tier: entry.tier,
      role: `${ch.tier} · ${ch.element} ${ch.role}`,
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
          title="Azur Promilia Reroll Tier List & Best Starting Banner"
          updatedAt={AZUR_PROMILIA_GAME.updatedAt}
          eyecatchUrl="/banners/games/azur-promilia-wiki-hero.webp"
          eyecatchAlt="Azur Promilia Reroll Tier List"
          eyecatchObjectPosition="object-[35%_center]"
          intro="Complete V1.0 reroll priority and active banner guide for Azur Promilia: target Minamoto Chiyo on Blade Concealing a Flame Heart (Dec 17, 2026 – Jan 5, 2027; 90-pull No-50/50 guarantee), or pair Phantom Blade Slash on Lone Sword to Its Sheath."
          gachaBanners={[
            {
              id: 'blade-concealing-flame-heart',
              title: 'Blade Concealing a Flame Heart',
              href: '/azur-promilia/characters/minamoto-chiyo',
              bannerUrl: '/banners/gacha/azur-promilia/flame-heart-chiyo.webp',
              rating: '★★★★★',
              badge: '90 Pity · No 50/50',
              period: 'Dec 17, 2026 – Jan 5, 2027',
              featuredName: 'Minamoto Chiyo (SS Dark Burst)',
              featuredHref: '/azur-promilia/characters/minamoto-chiyo',
              featuredIconUrl: chiyo?.portraitUrl,
              note: AZUR_PROMILIA_GACHA_SPECS.characterBanner,
            },
            {
              id: 'lone-sword-to-its-sheath',
              title: 'Lone Sword to Its Sheath',
              href: '/azur-promilia/anima-kibo#phantom-blade-slash',
              bannerUrl: '/banners/gacha/azur-promilia/lone-sword-anima.webp',
              rating: '★★★★★',
              badge: '80 Pity · No 50/50',
              period: 'Dec 17, 2026 – Jan 5, 2027',
              featuredName: 'Phantom Blade Slash (SS Burst Anima)',
              featuredHref: '/azur-promilia/anima-kibo#phantom-blade-slash',
              featuredIconUrl: '/banners/equipment/azur-promilia/phantom-blade-slash.webp',
              note: AZUR_PROMILIA_GACHA_SPECS.animaBanner,
            },
          ]}
          recommendTitle="Ideal Reroll Stopping Line"
          recommendPoints={[
            {
              highlight: 'Target #1 Minamoto Chiyo:',
              text: 'Current SS-tier limited Dark Burst carry (Dec 17, 2026 – Jan 5, 2027) with Hellfire & Demon Hand follow-up damage.',
            },
            {
              highlight: 'Zero 50/50 Safety Net:',
              text: AZUR_PROMILIA_GACHA_SPECS.characterBanner,
            },
            {
              highlight: 'S-Tier Standard Stops:',
              text: 'Rubina, Luruka, Morwyn, or Metsa are strong early stops paired with the 50/200-pull Standard 5★ selectors.',
            },
          ]}
          pityHeaders={['Banner', 'Hard Pity', 'Rule', 'Selector Milestone']}
          pityRows={[
            ['Blade Concealing a Flame Heart (Destiny)', '90 Pulls', 'No 50/50 · Guaranteed Minamoto Chiyo', 'First 5★ guaranteed featured'],
            ['Lone Sword to Its Sheath (Bond)', '80 Pulls', 'No 50/50 · Guaranteed Phantom Blade Slash', 'First 5★ guaranteed featured'],
            ['Order Observation (Standard)', 'Standard Pool', 'Beginner 30 pulls for 24 tickets', 'Free 5★ Selector at 50 & 200 pulls'],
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
