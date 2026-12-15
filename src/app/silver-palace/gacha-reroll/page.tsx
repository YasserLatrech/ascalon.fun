import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import {
  GachaGuideView,
  type GachaRerollDetailRow,
} from '@/components/macro/GachaGuideView';
import type { VisualBoardGroup, VisualBoardItem } from '@/components/macro/VisualTierBoard';
import { JsonLd } from '@/components/micro/JsonLd';
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import {
  SILVER_PALACE_CHARACTERS,
  SILVER_PALACE_GACHA_SPECS,
  SILVER_PALACE_GAME,
  SILVER_PALACE_WEAPONS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Silver Palace Gacha System, 100-Pull Pity & Pre-Reg Rewards',
  description:
    'Complete Silver Palace Revelations gacha breakdown: 100-pull Repertoires character pity (no 50/50 structure), 80-pull Monologues Motive pity, carry-over rules, and Dec 14 pre-registration rewards.',
  path: '/silver-palace/gacha-reroll',
  ogImage: SILVER_PALACE_GAME.bannerUrl,
  ogImageAlt: 'Silver Palace Gacha System and Pity Guide',
  type: 'article',
  keywords: [
    'Silver Palace gacha',
    'Silver Palace pity',
    'Silver Palace reroll',
    'Silver Palace pre-registration rewards',
  ],
});

const REROLL_GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'SS', label: 'SS', badgeClass: 'bg-rose-500 text-white' },
  { id: 'S', label: 'S', badgeClass: 'bg-amber-400 text-slate-950' },
  { id: 'A', label: 'A', badgeClass: 'bg-sky-400 text-slate-950' },
  { id: 'B', label: 'B', badgeClass: 'bg-slate-400 text-slate-950' },
];

export default function SilverPalaceGachaRerollPage() {
  const rerollOrder: Record<'SS' | 'S' | 'A' | 'B', number> = { SS: 0, S: 1, A: 2, B: 3 };
  const rerollTargets = SILVER_PALACE_CHARACTERS.filter(
    (c): c is typeof c & { readonly rerollTier: 'SS' | 'S' | 'A' | 'B' } => Boolean(c.rerollTier),
  ).sort((a, b) => rerollOrder[a.rerollTier] - rerollOrder[b.rerollTier]);
  const charMap = new Map(SILVER_PALACE_CHARACTERS.map((c) => [c.slug, c]));
  const cinderella = charMap.get('cinderella');
  const gratia = charMap.get('gratia');
  const detective = charMap.get('the-detective');

  const rerollItems: VisualBoardItem[] = rerollTargets.map((char) => ({
    slug: char.slug,
    name: char.name,
    group: char.rerollTier,
    tag: char.attribute,
    shortRole: `${char.attribute} · ${char.role}`,
    portraitUrl: char.portraitUrl,
    summary: char.summary,
    detailHref: `/silver-palace/characters/${char.slug}`,
  }));

  const rerollDetailRows: GachaRerollDetailRow[] = rerollTargets.map((char) => ({
    slug: char.slug,
    name: char.name,
    tier: char.rerollTier,
    role: `${char.faction} · ${char.attribute} ${char.role}`,
    portraitUrl: char.portraitUrl,
    href: `/silver-palace/characters/${char.slug}`,
    note: char.summary,
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Silver Palace Gacha System, Pity Rates & Pre-Registration Guide',
        url: `${SITE_URL}/silver-palace/gacha-reroll`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Silver Palace Wiki', path: '/silver-palace' },
        { name: 'Gacha & Pity', path: '/silver-palace/gacha-reroll' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SilverPalaceShell activeNav="gacha-reroll" breadcrumbLabel="Gacha & Pity">
        <GachaGuideView
          eyebrow={`[Silver Palace] ${SILVER_PALACE_GACHA_SPECS.systemName} Gacha System`}
          title="Silver Palace Gacha Banners, 100-Pull Pity & Day-1 Reroll Guide"
          updatedAt={SILVER_PALACE_GAME.updatedAt}
          eyecatchUrl="/banners/games/silver-palace-wiki-hero.webp"
          eyecatchAlt="Silver Palace Revelations Gacha Guide"
          eyecatchObjectPosition="object-[50%_20%]"
          intro="Complete breakdown of Silver Palace's Revelations gacha schedule, 100-pull No-50/50 character pity, 80-pull Monologues Motive weapon banners, carry-over mechanics, and Day-1 SS reroll targets."
          gachaBanners={[
            {
              id: 'sp-repertoires',
              title: 'Ants of Vengeance (Limited Repertoires)',
              href: '/silver-palace/characters/cinderella',
              bannerUrl: '/banners/gacha/silver-palace/ants-of-vengeance.webp',
              rating: '★★★★★ Must Pull',
              badge: '100 Pity · No 50/50',
              period: 'Dec 14, 2026 – Jan 4, 2027',
              featuredName: 'Cinderella + 4★ Argos, Bentham & Firtho',
              featuredHref: '/silver-palace/characters/cinderella',
              featuredIconUrl: cinderella?.portraitUrl,
              note: 'Highest launch DPS priority. 100-pull hard guarantee awards Cinderella with carry-over, plus rate-up 4★ Firtho.',
            },
            {
              id: 'sp-monologues',
              title: 'Her Heart, The Furnace Core (Limited Motive)',
              href: '/silver-palace/weapons-gear#mystery-of-flame-in-stone',
              bannerUrl: '/banners/gacha/silver-palace/furnace-core-motive.webp',
              rating: '★★★★☆ After Unit',
              badge: '80 Pity Motive',
              period: 'Dec 14, 2026 – Jan 4, 2027',
              featuredName: 'Mystery of Flame in Stone (5★)',
              featuredHref: '/silver-palace/weapons-gear#mystery-of-flame-in-stone',
              featuredIconUrl: SILVER_PALACE_WEAPONS[0]?.imageUrl,
              note: 'Cinderella signature 5★ Outlaw Motive boosting CRIT Rate and Ignis DMG. Roll only after securing Cinderella.',
            },
            {
              id: 'sp-beginner',
              title: 'A New Opening (Beginner 50-Pull Guarantee)',
              href: '/silver-palace/characters/gratia',
              bannerUrl: '/banners/gacha/silver-palace/new-opening-beginner.webp',
              rating: '★★★★☆ Starter',
              badge: '50-Pull ★5 Guarantee',
              period: 'Dec 14, 2026 – Permanent',
              featuredName: 'Gratia / Tinsley / Morgane / Rex / Cynthia II',
              featuredHref: '/silver-palace/characters/gratia',
              featuredIconUrl: gratia?.portraitUrl || detective?.portraitUrl,
              note: 'Guaranteed 5★ unit within 50 pulls from Gratia, Tinsley, Morgane, Rex, or Cynthia II.',
            },
            {
              id: 'sp-standard',
              title: 'Beyond the Curtain & Hidden Pages (Standard Pools)',
              href: '/silver-palace/tier-list',
              bannerUrl: '/banners/gacha/silver-palace/beyond-curtain-standard.webp',
              rating: '★★☆☆☆ Tickets Only',
              badge: 'Standard Repertoire & Motive',
              period: 'Dec 14, 2026 – Permanent',
              featuredName: 'Gratia / The Detective / Rex',
              featuredHref: '/silver-palace/characters/the-detective',
              featuredIconUrl: detective?.portraitUrl,
              note: 'Use Simulation Shots earned from milestones; avoid spending Reactor Crystals on standard Beyond the Curtain / Hidden Pages pools.',
            },
          ]}
          recommendTitle="Which Silver Palace Banner Should You Pull First?"
          recommendPoints={[
            {
              highlight: '100 Revelations Guarantee:',
              text: SILVER_PALACE_GACHA_SPECS.characterHardPity,
            },
            {
              highlight: 'No 50/50 Coin-Flip:',
              text: SILVER_PALACE_GACHA_SPECS.pityStructure,
            },
            {
              highlight: '80-Pull Motive Ceiling:',
              text: 'Wait until you unlock Cinderella or another T0 carry before rolling Monologues for Mystery of Flame in Stone.',
            },
            {
              highlight: 'Preserve Reactor Crystals:',
              text: 'Spend standard Simulation Shots on Standard Repertoires and save premium Reactor Crystals for limited carries.',
            },
          ]}
          pityHeaders={['Banner Pool', 'Hard Pity', 'Base Rate / Floor', 'Coin-Flip / Carry-Over']}
          pityRows={[
            [
              SILVER_PALACE_GACHA_SPECS.characterBannerName,
              '100 Revelations',
              SILVER_PALACE_GACHA_SPECS.characterBase5StarRate,
              'No 50/50 · Carries across Limited Banners',
            ],
            [
              SILVER_PALACE_GACHA_SPECS.equipmentBannerName,
              '80 Revelations',
              '0.8% base · ~1.8% consolidated',
              'Carries across Limited Motive Banners',
            ],
            [
              '4★ Guarantee Rule',
              'Every 10 Pulls',
              SILVER_PALACE_GACHA_SPECS.fourStarGuarantee,
              'Applies across all banner types',
            ],
          ]}
          rerollTitle="Day-1 Reroll Priority Tier List"
          rerollGroups={REROLL_GROUPS}
          rerollItems={rerollItems}
          rerollDetailRows={rerollDetailRows}
          extraTableTitle="Pre-Registration & Launch Milestone Rewards"
          extraTableHeaders={['Reward Category', 'Launch Details']}
          extraTableRows={SILVER_PALACE_GACHA_SPECS.preRegistrationRewards.map((reward, idx) => [
            `Milestone 0${idx + 1}`,
            reward,
          ])}
        />
      </SilverPalaceShell>
    </>
  );
}
