import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import { TeamFormationsView } from '@/components/macro/TeamFormationsView';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  AZUR_PROMILIA_CHARACTERS,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_TEAMS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Best Teams & 3-Unit Formations (V1.0)',
  description:
    'Azur Promilia best 3-unit teams: Tushan Xiaoyu Wind/Light Meta, Morwyn Electro Break, Rubina Crit Assault, Shalle Water Burst, Terara F2P & Kibo pairs.',
  path: '/azur-promilia/teams',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia Best Teams',
  type: 'article',
  keywords: [
    'Azur Promilia best teams',
    'Azur Promilia Tushan Xiaoyu team',
    'Azur Promilia Morwyn Rubina Shalle team',
  ],
});

export default function AzurPromiliaTeamsPage() {
  const charMap = new Map(AZUR_PROMILIA_CHARACTERS.map((c) => [c.slug, c]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Azur Promilia V1.0 Best 3-Unit Team Formations & Kibo Synergies',
        url: `${SITE_URL}/azur-promilia/teams`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Azur Promilia Wiki', path: '/azur-promilia' },
        { name: 'Best Teams', path: '/azur-promilia/teams' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="teams" breadcrumbLabel="Best Teams">
        <TeamFormationsView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/azur-promilia-wiki-hero.webp',
            bannerAlt: 'Azur Promilia Best Teams',
            title: 'Best 3-Unit Teams & Kibo Pairs',
            objectPositionClass: 'object-[48%_18%]',
          }}
          teams={AZUR_PROMILIA_TEAMS.map((team) => {
            const subChar = team.substituteSlug ? charMap.get(team.substituteSlug) : undefined;
            return {
              id: team.id,
              name: team.name,
              metaLabel: `Kibo: ${team.kiboNote}`,
              metaClass: 'text-emerald-300',
              summary: team.summary,
              members: [team.mainSlug, team.subSlug, team.supportSlug]
                .map((s) => charMap.get(s))
                .filter((m): m is NonNullable<typeof m> => Boolean(m))
                .map((ch) => ({
                  slug: ch.slug,
                  name: ch.name,
                  portraitUrl: ch.portraitUrl,
                  href: `/azur-promilia/characters/${ch.slug}`,
                })),
              substitute: subChar
                ? {
                    name: subChar.name,
                    portraitUrl: subChar.portraitUrl,
                    note: subChar.name,
                    label: 'Flex Swap',
                  }
                : undefined,
            };
          })}
        />
      </AzurPromiliaShell>
    </>
  );
}
