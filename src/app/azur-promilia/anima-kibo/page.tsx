import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import { EquipmentCatalogView } from '@/components/macro/EquipmentCatalogView';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  AZUR_PROMILIA_ANIMAS,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_KIBO_GUIDE,
  AZUR_PROMILIA_SIGIL_SETS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Best Anima Weapons, Equipment & Kibo Tier Guide â€” V1.0',
  description:
    'Azur Promilia Anima weapon tier list (SS, S, A), real in-game Accessories/Rings, Sigil sets, and Kibo companion guide.',
  path: '/azur-promilia/anima-kibo',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia Anima Weapons and Kibo Guide',
  type: 'article',
  keywords: [
    'Azur Promilia best Anima',
    'Azur Promilia Sigil sets',
    'Azur Promilia Kibo guide',
    'Azur Promilia Anima tier list',
  ],
});

export default function AzurPromiliaAnimaKiboPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Azur Promilia Best Anima Weapons, Equipment & Kibo Companion Guide',
        url: `${SITE_URL}/azur-promilia/anima-kibo`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Azur Promilia Wiki', path: '/azur-promilia' },
        { name: 'Anima & Kibo', path: '/azur-promilia/anima-kibo' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="anima-kibo" breadcrumbLabel="Anima & Kibo">
        <EquipmentCatalogView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/azur-promilia-wiki-hero.webp',
            bannerAlt: 'Azur Promilia Anima and Kibo Guide',
            title: 'Best Anima Weapons, Equipment & Kibo Guide',
            objectPositionClass: 'object-[48%_18%]',
          }}
          tocTitle="Azur Promilia Equipment & Kibo Contents"
          tierBoardId="anima-board"
          tierBoardTitle="Anima Tier Ranking Board (SS â€“ A)"
          catalogHref="/azur-promilia/selectors"
          catalogLabel="5â˜… Selector Guide â†’"
          detailsId="anima-tier-list"
          detailsTitle="Anima Stats & Best Characters"
          itemColumnLabel="Anima"
          statsColumnLabel="Main Stats"
          usersColumnLabel="Best Characters"
          summaryColumnLabel="Summary"
          items={AZUR_PROMILIA_ANIMAS.map((anima) => ({
            slug: anima.slug,
            name: anima.name,
            tier: anima.tier,
            imageUrl: anima.imageUrl,
            imageAspect: 'square',
            category: anima.targetRole,
            stats: anima.mainStats,
            usersText: anima.bestUsers,
            summary: anima.summary,
          }))}
          gearSectionId="sigil-sets"
          gearSectionTitle="Craftable Equipment, Rings & Accessory Sets"
          gearColumnLabel="Equipment Set"
          gearBonusLabel="Focus & Set Bonus"
          gearUsersLabel="Best Characters"
          gearPriorityLabel="Substat Priority"
          gearSets={AZUR_PROMILIA_SIGIL_SETS.map((sigil) => ({
            id: sigil.id,
            name: sigil.name,
            subtitle: sigil.pieces,
            imageUrl: sigil.imageUrl,
            bonus: sigil.focus,
            users: sigil.bestUsers,
            priorityStats: sigil.priorityStats,
          }))}
          companionsId="kibo-priorities"
          companionsTitle="Partner Kibo Companions & Breeding Priorities"
          companions={AZUR_PROMILIA_KIBO_GUIDE}
        />
      </AzurPromiliaShell>
    </>
  );
}
