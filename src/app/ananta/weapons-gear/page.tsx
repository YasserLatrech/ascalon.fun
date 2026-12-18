import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';
import { AnantaShell } from '@/components/AnantaShell';
import { EquipmentCatalogView } from '@/components/macro/EquipmentCatalogView';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  ANANTA_CHARACTERS,
  ANANTA_GAME,
  ANANTA_GEAR_SETS,
  ANANTA_WEAPONS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'ANANTA Signature Kits, Traversal Weapons & Loadout Sets â€” Wiki Guide',
  description:
    'Complete ANANTA (Project Mugen) operative signature kits, morphing vehicles, ACD / Chongxiao district combat loadouts & traversal modules ahead of Jan 15 launch.',
  path: '/ananta/weapons-gear',
  ogImage: ANANTA_GAME.bannerUrl,
  ogImageAlt: 'ANANTA Signature Kits and Loadout Sets',
  type: 'article',
  keywords: [
    'ANANTA weapons',
    'ANANTA signature gear',
    'ANANTA Taffy mallet',
    'ANANTA loadout sets',
  ],
});

export default function AnantaWeaponsGearPage() {
  const charMap = new Map(ANANTA_CHARACTERS.map((ch) => [ch.slug, ch]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'ANANTA Signature Kits & District Combat Loadouts',
        url: `${SITE_URL}/ananta/weapons-gear`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'ANANTA Wiki', path: '/ananta' },
        { name: 'Gear & Loadouts', path: '/ananta/weapons-gear' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AnantaShell activeNav="weapons-gear" breadcrumbLabel="Gear & Loadouts">
        <EquipmentCatalogView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/ananta-wiki-hero.webp',
            bannerAlt: 'ANANTA Signature Kits and Loadouts',
            title: 'ANANTA Signature Kits & Loadout Modules',
            objectPositionClass: 'object-center',
          }}
          tocTitle="ANANTA Gear & Loadouts Contents"
          showTierBoard={false}
          catalogHref="/ananta/characters"
          catalogLabel="Operative Builds â†’"
          detailsId="signature-kits"
          detailsTitle="Operative Signature Weapons & Traversal Kits"
          itemColumnLabel="Signature Kit"
          statsColumnLabel="Stats & Role"
          usersColumnLabel="Operative"
          summaryColumnLabel="Overview"
          items={ANANTA_WEAPONS.map((wp) => ({
            slug: wp.slug,
            name: wp.name,
            tier: wp.rarity,
            imageUrl: wp.imageUrl,
            imageAspect: 'square',
            category: wp.kitType,
            stats: wp.mainStats,
            summary: wp.summary,
            users: wp.bestUsers
              .map((slug) => charMap.get(slug))
              .filter((c): c is NonNullable<typeof c> => Boolean(c))
              .map((ch) => ({
                slug: ch.slug,
                name: ch.name,
                portraitUrl: ch.portraitUrl,
                href: `/ananta/characters/${ch.slug}`,
              })),
          }))}
          gearSectionId="district-loadouts"
          gearSectionTitle="District Combat Loadout & Mobility Modules"
          gearColumnLabel="Loadout Set"
          gearBonusLabel="Effect & Focus"
          gearUsersLabel="Best Operatives"
          gearPriorityLabel="Priority Stats"
          gearSets={ANANTA_GEAR_SETS.map((gear) => ({
            id: gear.id,
            name: gear.name,
            subtitle: gear.pieces,
            bonus: gear.focus,
            users: gear.bestUsers,
            priorityStats: gear.priorityStats,
          }))}
        />
      </AnantaShell>
    </>
  );
}
