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
import { TeamFormationsView } from '@/components/macro/TeamFormationsView';
import { JsonLd } from '@/components/micro/JsonLd';
import { ANANTA_CHARACTERS, ANANTA_GAME, ANANTA_TEAMS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'ANANTA Best Squads & 4-Unit Swapping Teams (Jan 15)',
  description:
    'Top 4-character story-unlocked squads for ANANTA (Project Mugen): ACD Nova City Core, Chongxiao & Strategy Core, High-Speed Urban Traversal & District Ops.',
  path: '/ananta/teams',
  ogImage: ANANTA_GAME.bannerUrl,
  ogImageAlt: 'ANANTA Best 4-Character Squads',
  type: 'article',
  keywords: ['ANANTA best teams', 'ANANTA squads', 'Project Mugen party formations', 'ANANTA Taffy team'],
});

export default function AnantaTeamsPage() {
  const charMap = new Map(ANANTA_CHARACTERS.map((ch) => [ch.slug, ch]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'ANANTA Best 4-Character Swap Squads & Synergies',
        url: `${SITE_URL}/ananta/teams`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'ANANTA Wiki', path: '/ananta' },
        { name: 'Best Squads', path: '/ananta/teams' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AnantaShell activeNav="teams" breadcrumbLabel="Best Squads">
        <TeamFormationsView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/ananta-wiki-hero.webp',
            bannerAlt: 'ANANTA Best Squads',
            title: 'ANANTA Best 4-Character Squads',
            objectPositionClass: 'object-[55%_22%]',
          }}
          teams={ANANTA_TEAMS.map((team) => {
            const subChar = team.substituteSlug ? charMap.get(team.substituteSlug) : undefined;
            return {
              id: team.id,
              name: team.name,
              metaLabel: team.cityFocus,
              metaClass: 'text-sky-300',
              summary: team.rotationSummary,
              members: team.memberSlugs
                .map((slug) => charMap.get(slug))
                .filter((c): c is NonNullable<typeof c> => Boolean(c))
                .map((ch) => ({
                  slug: ch.slug,
                  name: ch.name,
                  portraitUrl: ch.portraitUrl,
                  href: `/ananta/characters/${ch.slug}`,
                })),
              substitute: team.substituteNote
                ? {
                    name: subChar?.name || 'Flex',
                    portraitUrl: subChar?.portraitUrl,
                    note: team.substituteNote,
                    label: 'Flex Swap',
                  }
                : undefined,
            };
          })}
        />
      </AnantaShell>
    </>
  );
}
