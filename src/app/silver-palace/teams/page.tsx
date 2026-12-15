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
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import { SILVER_PALACE_CHARACTERS, SILVER_PALACE_GAME, SILVER_PALACE_TEAMS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Silver Palace Best Teams & Party Formations (Dec 14 Meta)',
  description:
    'Top 4-character launch party formations for Silver Palace: Cinderella Ignis Burn Core, The Detective Gravitas Core, Rex Fulmen Resonance & Bentham Glacies Freeze Control.',
  path: '/silver-palace/teams',
  ogImage: SILVER_PALACE_GAME.bannerUrl,
  ogImageAlt: 'Silver Palace Best Party Formations',
  type: 'article',
  keywords: [
    'Silver Palace best teams',
    'Silver Palace Cinderella team',
    'Silver Palace party formation',
    'Silver Palace Gratia Cynthia II',
  ],
});

export default function SilverPalaceTeamsPage() {
  const charMap = new Map(SILVER_PALACE_CHARACTERS.map((ch) => [ch.slug, ch]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Silver Palace Best 4-Character Launch Teams & Synergies',
        url: `${SITE_URL}/silver-palace/teams`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Silver Palace Wiki', path: '/silver-palace' },
        { name: 'Best Teams', path: '/silver-palace/teams' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SilverPalaceShell activeNav="teams" breadcrumbLabel="Best Teams">
        <TeamFormationsView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/silver-palace-wiki-hero.webp',
            bannerAlt: 'Silver Palace Best Party Formations',
            title: 'Silver Palace Best Party Formations',
            objectPositionClass: 'object-[50%_20%]',
          }}
          teams={SILVER_PALACE_TEAMS.map((team) => {
            const subChar = team.substituteSlug ? charMap.get(team.substituteSlug) : undefined;
            return {
              id: team.id,
              name: team.name,
              metaLabel: team.attributeFocus,
              metaClass: 'text-[#fbbf24]',
              summary: team.rotationSummary,
              members: team.memberSlugs
                .map((slug) => charMap.get(slug))
                .filter((ch): ch is NonNullable<typeof ch> => Boolean(ch))
                .map((ch) => ({
                  slug: ch.slug,
                  name: ch.name,
                  portraitUrl: ch.portraitUrl,
                  href: `/silver-palace/characters/${ch.slug}`,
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
      </SilverPalaceShell>
    </>
  );
}
