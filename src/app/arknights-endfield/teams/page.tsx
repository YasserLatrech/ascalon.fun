import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { EndfieldShell } from '@/components/EndfieldShell';
import { TeamFormationsView } from '@/components/macro/TeamFormationsView';
import { JsonLd } from '@/components/micro/JsonLd';
import { ENDFIELD_GAME, ENDFIELD_OPERATORS, ENDFIELD_TEAMS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Arknights: Endfield Best Teams & Elemental Squads (9 Comps)',
  description:
    'Arknights: Endfield best 4-operator teams: Minho Arts Meta, Su Cryo Hypercarry, Okugi Universal Arts, Kay-chan ver1.7 Nature, Mi Fu Physical & F2P starter.',
  path: '/arknights-endfield/teams',
  ogImage: ENDFIELD_GAME.bannerUrl,
  ogImageAlt: 'Arknights: Endfield Best Team Formations',
  type: 'article',
  keywords: [
    'Arknights Endfield best teams',
    'Endfield Minho Arts team',
    'Endfield Su Cryo team',
    'Endfield party comps',
  ],
});

export default function EndfieldTeamsPage() {
  const opMap = new Map(ENDFIELD_OPERATORS.map((op) => [op.slug, op]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Arknights: Endfield Best 4-Operator Team Formations (9 Meta Squads)',
        url: `${SITE_URL}/arknights-endfield/teams`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Arknights: Endfield Wiki', path: '/arknights-endfield' },
        { name: 'Best Teams', path: '/arknights-endfield/teams' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="teams" breadcrumbLabel="Best Teams">
        <TeamFormationsView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: ENDFIELD_GAME.bannerUrl,
            bannerAlt: 'Arknights: Endfield Best Teams',
            title: 'Best 4-Operator Team Formations',
            objectPositionClass: 'object-[50%_22%]',
          }}
          teams={ENDFIELD_TEAMS.map((team) => {
            const subOp = team.substituteSlug ? opMap.get(team.substituteSlug) : undefined;
            return {
              id: team.id,
              name: team.name,
              metaLabel: team.elementFocus,
              metaClass: 'text-yellow-300',
              summary: team.rotationSummary,
              members: team.memberSlugs
                .map((slug) => opMap.get(slug))
                .filter((m): m is NonNullable<typeof m> => Boolean(m))
                .map((op) => ({
                  slug: op.slug,
                  name: op.name,
                  portraitUrl: op.portraitUrl,
                  href: `/arknights-endfield/operators/${op.slug}`,
                })),
              substitute:
                subOp && team.substituteNote
                  ? {
                      name: subOp.name,
                      portraitUrl: subOp.portraitUrl,
                      note: team.substituteNote,
                      label: `Flex (${subOp.name})`,
                    }
                  : undefined,
            };
          })}
        />
      </EndfieldShell>
    </>
  );
}
