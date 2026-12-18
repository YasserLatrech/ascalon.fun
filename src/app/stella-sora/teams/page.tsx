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
import { StellaSoraShell } from '@/components/StellaSoraShell';
import {
  STELLA_SORA_CHARACTERS,
  STELLA_SORA_GAME,
  STELLA_SORA_TEAMS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Stella Sora Best Teams â€” 6 Elemental 3-Trekker Formations',
  description:
    'Stella Sora best party builds across Water (Chitose), Fire (Fuyuka), Light (Firstlight Noya), Wind (Nazuka), Earth (Sparkla) & Dark (Karin).',
  path: '/stella-sora/teams',
  ogImage: STELLA_SORA_GAME.bannerUrl,
  ogImageAlt: 'Stella Sora Best Party Formations',
  type: 'article',
  keywords: ['Stella Sora best teams', 'Stella Sora party build', 'Chitose Aqua', 'Fuyuka Fire'],
});

export default function StellaSoraTeamsPage() {
  const charMap = new Map(STELLA_SORA_CHARACTERS.map((ch) => [ch.slug, ch]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Stella Sora Best 3-Trekker Elemental Party Formations',
        url: `${SITE_URL}/stella-sora/teams`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Stella Sora Wiki', path: '/stella-sora' },
        { name: 'Best Teams', path: '/stella-sora/teams' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <StellaSoraShell activeNav="teams" breadcrumbLabel="Best Teams">
        <TeamFormationsView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: '/banners/games/stella-sora-wiki-hero.webp',
            bannerAlt: 'Stella Sora Best Teams',
            title: 'Stella Sora Best 3-Trekker Teams',
            objectPositionClass: 'object-center',
          }}
          teams={STELLA_SORA_TEAMS.map((team) => {
            const subChar = team.substituteSlug ? charMap.get(team.substituteSlug) : undefined;
            return {
              id: team.id,
              name: team.name,
              metaLabel: team.elementFocus,
              metaClass: 'text-rose-300',
              summary: team.buildNotes,
              members: [team.mainSlug, ...team.supportSlugs]
                .map((s) => charMap.get(s))
                .filter((c): c is NonNullable<typeof c> => Boolean(c))
                .map((ch) => ({
                  slug: ch.slug,
                  name: ch.name,
                  portraitUrl: ch.portraitUrl,
                  href: `/stella-sora/characters/${ch.slug}`,
                })),
              substitute: team.substituteNote
                ? {
                    name: subChar?.name || 'Flex',
                    portraitUrl: subChar?.portraitUrl,
                    note: team.substituteNote,
                    label: 'Flex Alternative',
                  }
                : undefined,
            };
          })}
        />
      </StellaSoraShell>
    </>
  );
}
