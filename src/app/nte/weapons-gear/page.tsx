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
import { NteShell } from '@/components/NteShell';
import { NTE_CHARACTERS, NTE_GAME, NTE_GEAR_SETS, NTE_WEAPONS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'NTE Best Weapons (Arc Discs) & Drive Blocks â€” Ver 1.4 Build Guide',
  description:
    'Neverness to Everness (NTE) Ver 1.4 Arc Disc weapon tier list (SS/S/A) and Drive Core / Block gear sets with real in-game icons.',
  path: '/nte/weapons-gear',
  ogImage: NTE_GAME.bannerUrl,
  ogImageAlt: 'NTE Weapons and Gear Sets Guide',
  type: 'article',
  keywords: ['NTE best weapons', 'NTE Arc Discs tier list', 'NTE gear sets', 'B-Side of the Moon'],
});

export default function NteWeaponsGearPage() {
  const charMap = new Map(NTE_CHARACTERS.map((ch) => [ch.slug, ch]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'NTE Ver 1.4 Best Arc Discs & Drive Block Guide',
        url: `${SITE_URL}/nte/weapons-gear`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'NTE Wiki', path: '/nte' },
        { name: 'Weapons & Gear', path: '/nte/weapons-gear' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <NteShell activeNav="weapons-gear" breadcrumbLabel="Weapons & Gear">
        <EquipmentCatalogView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/nte-wiki-hero.webp',
            bannerAlt: 'NTE Arc Discs and Gear Guide',
            title: 'NTE Arc Discs & Drive Block Guide',
            objectPositionClass: 'object-center',
          }}
          tocTitle="NTE Arc Discs & Gear Contents"
          tierBoardId="arc-discs-board"
          tierBoardTitle="Arc Disc Tier Ranking Board (SS â€“ A)"
          catalogHref="/nte/tier-list"
          catalogLabel="Esper Builds â†’"
          detailsId="arc-discs"
          detailsTitle="Arc Disc Evaluations & Best Espers"
          itemColumnLabel="Arc Disc"
          statsColumnLabel="Main Stats"
          usersColumnLabel="Best Espers"
          summaryColumnLabel="Summary"
          items={NTE_WEAPONS.map((wp) => ({
            slug: wp.slug,
            name: wp.name,
            tier: wp.tier,
            imageUrl: wp.imageUrl,
            imageAspect: 'square',
            category: wp.arcDisc,
            stats: wp.mainStats,
            summary: wp.summary,
            users: wp.bestUsers
              .map((slug) => charMap.get(slug))
              .filter((c): c is NonNullable<typeof c> => Boolean(c))
              .map((ch) => ({
                slug: ch.slug,
                name: ch.name,
                portraitUrl: ch.portraitUrl,
                href: `/nte/characters/${ch.slug}`,
              })),
          }))}
          gearSectionId="nte-gear-sets"
          gearSectionTitle="Drive Core & Drive Block Gear Sets"
          gearColumnLabel="Gear Set"
          gearBonusLabel="2pc / 4pc Bonus"
          gearUsersLabel="Recommended Espers"
          gearPriorityLabel="Main Stats & Substats"
          gearSets={NTE_GEAR_SETS.map((gear) => ({
            id: gear.id,
            name: gear.name,
            imageUrl: gear.imageUrl,
            bonus: gear.bonus,
            users: gear.recommendedFor,
            priorityStats: `${gear.mainStats} Â· ${gear.substats}`,
          }))}
        />
      </NteShell>
    </>
  );
}
