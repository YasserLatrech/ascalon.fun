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
import { StellaSoraShell } from '@/components/StellaSoraShell';
import { STELLA_SORA_DISCS, STELLA_SORA_EMBLEMS, STELLA_SORA_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Stella Sora Best Loss Records (Discs) & Emblems â€” Complete Guide',
  description:
    'Stella Sora Loss Record / Disc tier list (SS, S, A) with official Loss Record card art and Level 70+ Element Emblem priorities.',
  path: '/stella-sora/discs',
  ogImage: STELLA_SORA_GAME.bannerUrl,
  ogImageAlt: 'Stella Sora Best Loss Records and Emblems Tier List',
  type: 'article',
  keywords: ['Stella Sora Loss Records', 'Stella Sora best discs', 'Stella Sora Emblems', 'Stella Sora disc tier list'],
});

export default function StellaSoraDiscsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Stella Sora Best Loss Records (Discs) & Emblem Sets',
        url: `${SITE_URL}/stella-sora/discs`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Stella Sora Wiki', path: '/stella-sora' },
        { name: 'Best Discs', path: '/stella-sora/discs' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <StellaSoraShell activeNav="discs" breadcrumbLabel="Best Discs">
        <EquipmentCatalogView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/stella-sora-wiki-hero.webp',
            bannerAlt: 'Stella Sora Best Loss Records',
            title: 'Stella Sora Best Loss Records & Emblems',
            objectPositionClass: 'object-center',
          }}
          tocTitle="Stella Sora Discs & Emblems Contents"
          tierBoardId="discs-board"
          tierBoardTitle="Loss Record Tier Ranking Board (SS â€“ A)"
          catalogHref="/stella-sora/tier-list"
          catalogLabel="Trekker Builds â†’"
          detailsId="loss-records"
          detailsTitle="Loss Record Evaluations & Sources"
          itemColumnLabel="Loss Record"
          statsColumnLabel="Main Stats"
          usersColumnLabel="Source"
          summaryColumnLabel="Meta Note"
          items={STELLA_SORA_DISCS.map((disc) => ({
            slug: disc.slug,
            name: disc.name,
            tier: disc.tier,
            imageUrl: disc.imageUrl,
            imageAspect: 'square',
            category: disc.element,
            stats: disc.mainStats,
            usersText: disc.source,
            summary: disc.summary,
          }))}
          gearSectionId="emblem-sets"
          gearSectionTitle="Endgame Level 70+ Element Emblems & Trait Priorities"
          gearColumnLabel="Element Emblem"
          gearBonusLabel="Emblem Slots (Lv.70+)"
          gearUsersLabel="Best Trekkers"
          gearPriorityLabel="Trait Roll Priority"
          gearSets={STELLA_SORA_EMBLEMS.map((emb) => ({
            id: emb.id,
            name: emb.name,
            subtitle: `${emb.element} Core`,
            imageUrl: emb.imageUrl,
            bonus: emb.slotFocus,
            users: emb.bestUsers,
            priorityStats: emb.priorityStats,
          }))}
        />
      </StellaSoraShell>
    </>
  );
}
