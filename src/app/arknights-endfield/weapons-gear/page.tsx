import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';
import { EndfieldShell } from '@/components/EndfieldShell';
import { EquipmentCatalogView } from '@/components/macro/EquipmentCatalogView';
import { JsonLd } from '@/components/micro/JsonLd';
import { ENDFIELD_GAME, ENDFIELD_GEAR_SETS, ENDFIELD_WEAPONS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Arknights: Endfield Best Weapons & Talos-II Gear Sets — ver1.7 Guide',
  description:
    'Arknights: Endfield weapon tier list (SS, S, A) and forged Talos-II 3pc/4pc gear set bonuses with real in-game icons and priority substats.',
  path: '/arknights-endfield/weapons-gear',
  ogImage: ENDFIELD_GAME.bannerUrl,
  ogImageAlt: 'Arknights Endfield Weapons and Gear Sets',
  type: 'article',
  keywords: [
    'Arknights Endfield best weapons',
    'Endfield weapon tier list',
    'Endfield gear sets',
    'Talos-II forged equipment',
  ],
});

export default function EndfieldWeaponsGearPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Arknights: Endfield Best Weapons & Forged Gear Sets (ver1.7)',
        url: `${SITE_URL}/arknights-endfield/weapons-gear`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Arknights: Endfield Wiki', path: '/arknights-endfield' },
        { name: 'Weapons & Gear', path: '/arknights-endfield/weapons-gear' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="weapons-gear" breadcrumbLabel="Weapons & Gear">
        <EquipmentCatalogView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: ENDFIELD_GAME.bannerUrl,
            bannerAlt: 'Arknights: Endfield Weapons and Gear Guide',
            title: 'Best Weapons & Talos-II Gear Sets',
            objectPositionClass: 'object-[50%_22%]',
          }}
          tocTitle="Endfield Weapons & Gear Contents"
          tierBoardId="weapons-board"
          tierBoardTitle="Weapon Tier Ranking Board (SS – A)"
          catalogHref="/arknights-endfield/tier-list"
          catalogLabel="Operator Builds →"
          detailsId="weapons-ranking"
          detailsTitle="Weapon Evaluations & Best Operators"
          itemColumnLabel="Weapon"
          statsColumnLabel="Weapon Class"
          usersColumnLabel="Best Operators"
          summaryColumnLabel="Evaluation"
          items={ENDFIELD_WEAPONS.map((wp) => ({
            slug: wp.slug,
            name: wp.name,
            tier: wp.tier,
            imageUrl: wp.imageUrl,
            imageAspect: 'square',
            category: wp.weaponType,
            stats: wp.weaponType,
            usersText: wp.signatureFor,
            summary: wp.summary,
          }))}
          gearSectionId="forged-gear-sets"
          gearSectionTitle="Endgame Forged Armor & Gear Sets (AIC Blueprints)"
          gearColumnLabel="Armor Set"
          gearBonusLabel="Set Bonus & Focus"
          gearUsersLabel="Recommended Operators"
          gearPriorityLabel="Priority Stats"
          gearSets={ENDFIELD_GEAR_SETS.map((gear) => ({
            id: gear.id,
            name: gear.name,
            subtitle: gear.pieces,
            imageUrl: gear.imageUrl,
            bonus: gear.focus,
            users: gear.bestUsers,
            priorityStats: gear.priorityStats,
          }))}
        />
      </EndfieldShell>
    </>
  );
}
