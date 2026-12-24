import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';
import { TeamFormationsView } from '@/components/macro/TeamFormationsView';
import { JsonLd } from '@/components/micro/JsonLd';
import { NteShell } from '@/components/NteShell';
import { NTE_CHARACTERS, NTE_GAME, NTE_TEAMS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'NTE Best Party Formations — 6 Meta Esper Link Squads',
  description:
    'Top Ver 1.4 party compositions for Neverness to Everness (NTE): Blackbird Discordance, Linko Mudburn, Zankou Mudburn, Iroi & Shinku Surge Charge, Chaos Delay & Lacrimosa Optimal.',
  path: '/nte/teams',
  ogImage: NTE_GAME.bannerUrl,
  ogImageAlt: 'NTE Best Party Formations',
  type: 'article',
  keywords: ['NTE best teams', 'Neverness to Everness party formation', 'NTE Mudburn', 'NTE Surge Charge'],
});

export default function NteTeamsPage() {
  const charMap = new Map(NTE_CHARACTERS.map((ch) => [ch.slug, ch]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'NTE Best 4-Unit Party Formations & Esper Link Combos',
        url: `${SITE_URL}/nte/teams`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'NTE Wiki', path: '/nte' },
        { name: 'Best Teams', path: '/nte/teams' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <NteShell activeNav="teams" breadcrumbLabel="Best Teams">
        <TeamFormationsView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/nte-wiki-hero.webp',
            bannerAlt: 'NTE Best Party Formations',
            title: 'NTE Best 4-Esper Party Formations',
            objectPositionClass: 'object-center',
          }}
          teams={NTE_TEAMS.map((team) => {
            const subChar = team.substituteSlug ? charMap.get(team.substituteSlug) : undefined;
            return {
              id: team.id,
              name: team.name,
              metaLabel: team.elementFocus,
              metaClass: 'text-purple-300',
              summary: team.rotationSummary,
              members: team.memberSlugs
                .map((slug) => charMap.get(slug))
                .filter((c): c is NonNullable<typeof c> => Boolean(c))
                .map((ch) => ({
                  slug: ch.slug,
                  name: ch.name,
                  portraitUrl: ch.portraitUrl,
                  href: `/nte/characters/${ch.slug}`,
                })),
              substitute: team.substituteNote
                ? {
                    name: subChar?.name || 'Substitute',
                    portraitUrl: subChar?.portraitUrl,
                    note: team.substituteNote,
                    label: 'Flex Swap',
                  }
                : undefined,
            };
          })}
        />
      </NteShell>
    </>
  );
}
