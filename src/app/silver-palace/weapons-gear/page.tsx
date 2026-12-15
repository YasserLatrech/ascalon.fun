import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';
import { EquipmentCatalogView } from '@/components/macro/EquipmentCatalogView';
import { JsonLd } from '@/components/micro/JsonLd';
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import {
  SILVER_PALACE_CHARACTERS,
  SILVER_PALACE_GAME,
  SILVER_PALACE_GEAR_SETS,
  SILVER_PALACE_WEAPONS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Silver Palace Best Motives (Weapons) & Reactor Gear Sets — Launch Guide',
  description:
    'Silver Palace Motive tier list (SS/S/A), official stats & passives, fixed-stat 4pc Reactor Gear Sets & best character pairings.',
  path: '/silver-palace/weapons-gear',
  ogImage: SILVER_PALACE_GAME.bannerUrl,
  ogImageAlt: 'Silver Palace Motives and Reactor Gear Guide',
  type: 'article',
  keywords: [
    'Silver Palace best Motives',
    'Silver Palace weapons',
    'Silver Palace gear sets',
    'Mystery of Flame in Stone',
  ],
});

export default function SilverPalaceWeaponsGearPage() {
  const charMap = new Map(SILVER_PALACE_CHARACTERS.map((ch) => [ch.slug, ch]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Silver Palace Best Motives (Weapons) & Reactor Gear Sets',
        url: `${SITE_URL}/silver-palace/weapons-gear`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Silver Palace Wiki', path: '/silver-palace' },
        { name: 'Motives & Gear', path: '/silver-palace/weapons-gear' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SilverPalaceShell activeNav="weapons-gear" breadcrumbLabel="Motives & Gear">
        <EquipmentCatalogView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/silver-palace-wiki-hero.webp',
            bannerAlt: 'Silver Palace Motives and Reactor Gear',
            title: 'Silver Palace Best Motives & Gear Sets',
            objectPositionClass: 'object-[50%_20%]',
          }}
          tocTitle="Silver Palace Motives & Gear Directory"
          tierBoardId="motives-board"
          tierBoardTitle="Motive Tier Ranking Board (SS – A)"
          catalogHref="/silver-palace/characters"
          catalogLabel="Character Builds →"
          detailsId="motives-details"
          detailsTitle="Motive Stats, Passives & Compatible Characters"
          itemColumnLabel="Motive"
          statsColumnLabel="Lv.Max Stats"
          usersColumnLabel="Best Users"
          summaryColumnLabel="Passive Effect & Notes"
          items={SILVER_PALACE_WEAPONS.map((wp) => ({
            slug: wp.slug,
            name: wp.name,
            tier: wp.tier,
            imageUrl: wp.imageUrl,
            imageAspect: 'card',
            category: wp.identity,
            stats: wp.mainStats,
            summary: wp.summary,
            users: wp.bestUsers
              .map((slug) => charMap.get(slug))
              .filter((c): c is NonNullable<typeof c> => Boolean(c))
              .map((ch) => ({
                slug: ch.slug,
                name: ch.name,
                portraitUrl: ch.portraitUrl,
                href: `/silver-palace/characters/${ch.slug}`,
              })),
          }))}
          gearSectionId="reactor-gear-sets"
          gearSectionTitle="4-Piece Reactor Gear Sets (Fixed Per-Rarity Stats)"
          gearNotice="Gear spans 4 slots (Head, Necklace, Sub-Weapon, Accessory) with deterministic fixed stats per rarity—farm Gold-rarity 4pc sets at your highest unlocked boss difficulty instead of chasing random substats."
          gearColumnLabel="Reactor Gear Set"
          gearBonusLabel="4-Piece Set Bonus & Focus"
          gearUsersLabel="Best Characters"
          gearPriorityLabel="Farming Priority"
          gearSets={SILVER_PALACE_GEAR_SETS.map((gear) => ({
            id: gear.id,
            name: gear.name,
            bonus: gear.focus,
            users: gear.bestUsers,
            priorityStats: gear.priorityStats,
          }))}
        />
      </SilverPalaceShell>
    </>
  );
}
