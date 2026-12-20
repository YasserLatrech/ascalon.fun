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
  SILVER_PALACE_CATALYSTS,
  SILVER_PALACE_CHARACTERS,
  SILVER_PALACE_EPIPHANIES,
  SILVER_PALACE_GAME,
  SILVER_PALACE_GEAR_SETS,
  SILVER_PALACE_WEAPONS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Silver Palace Best Motives, Implements, Epiphanies & Catalysts',
  description:
    'Complete Silver Palace English equipment database: all 54 Motives (5★ & 4★), 16 fixed-stat 4pc Implement Sets (64 pieces), 29 5★ Epiphanies, and 17 Reactor Catalysts.',
  path: '/silver-palace/weapons-gear',
  ogImage: SILVER_PALACE_GAME.bannerUrl,
  ogImageAlt: 'Silver Palace Motives, Implements, Epiphanies and Catalysts Guide',
  type: 'article',
  keywords: [
    'Silver Palace best Motives',
    'Silver Palace Implements gear sets',
    'Silver Palace Epiphanies Catalysts',
    'The Burning Stone Mystery',
    'Embers and Flame',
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
            bannerAlt: 'Silver Palace Motives, Implements, Epiphanies & Catalysts',
            title: 'Silver Palace Motives, Implements, Epiphanies & Catalysts',
            objectPositionClass: 'object-[50%_20%]',
          }}
          tocTitle="Silver Palace Equipment Directory"
          tierBoardId="motives-board"
          tierBoardTitle="Motive Tier Ranking Board (SS – A · 54 5★ & 4★ Weapons)"
          catalogHref="/silver-palace/characters"
          catalogLabel="Character Builds →"
          detailsId="motives-details"
          detailsTitle="Motive Stats, Passives & Identity Requirements"
          itemColumnLabel="Motive"
          statsColumnLabel="Lv.80 Stats & Passive"
          usersColumnLabel="Best Users"
          summaryColumnLabel="Passive Effect (T1→T5)"
          items={SILVER_PALACE_WEAPONS.map((wp) => ({
            slug: wp.slug,
            name: wp.name,
            tier: wp.tier,
            imageUrl: wp.imageUrl,
            imageAspect: wp.imageAspect ?? 'portrait',
            category: `${wp.identity} · ${wp.rarity}`,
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
          gearSectionId="implement-gear-sets"
          gearSectionTitle="4-Piece Implement Gear Sets (All 16 Official Sets · Fixed Stats)"
          gearNotice="Implements span 4 slots (Head, Neck, Secondary Weapon, Accessory) with NO 2-piece set bonus—always equip a matching 4-piece set. Stats per rarity are fixed (zero RNG substats), and Refine 0→5 doubles every piece’s second stat line. Fixed piece stats shown below at Orange Lv.70 (Refine 0)."
          gearColumnLabel="Implement Set"
          gearBonusLabel="4-Piece Bonus & Pieces"
          gearUsersLabel="Best Characters"
          gearPriorityLabel="Lv.70 Fixed Piece Stats"
          gearSets={SILVER_PALACE_GEAR_SETS.map((gear) => ({
            id: gear.id,
            name: gear.name,
            subtitle: gear.pieces,
            imageUrl: gear.imageUrl,
            pieceItems: gear.pieceItems,
            bonus: gear.focus,
            users: gear.bestUsers,
            priorityStats: gear.priorityStats,
          }))}
          epiphaniesId="epiphanies-catalog"
          epiphaniesTitle="All 29 5★ Epiphanies (Narrative Relics & Addendums)"
          epiphaniesNotice="Epiphanies occupy each character’s 5th equipment slot. Every Epiphany has a fixed Main Stat, 3 fixed Substats, a named passive effect, and up to 4 rollable Addendums."
          epiphanies={SILVER_PALACE_EPIPHANIES.map((ep) => ({
            slug: ep.slug,
            name: ep.name,
            tier: ep.tier,
            level: ep.level,
            mainStat: ep.mainStat,
            substats: ep.substats,
            effectName: ep.effectName,
            effect: ep.effect,
            imageUrl: ep.imageUrl,
            bestUsersText: ep.bestUsers
              .map((slug) => charMap.get(slug)?.name || slug)
              .join(', '),
          }))}
          catalystsId="catalysts-catalog"
          catalystsTitle="All 17 Reactor Catalysts (Tactical Assault Sockets)"
          catalystsNotice="Characters share a single team Power budget (3 → 7 → 14 by Crisis Level) across 3 Reactor sockets per unit (Socket 1 = 1 Power, Socket 2 = 2 Power, Socket 3 = 4 Power). Slotted Catalysts activate automatically on Tactical Assault swaps."
          catalysts={SILVER_PALACE_CATALYSTS}
        />
      </SilverPalaceShell>
    </>
  );
}
