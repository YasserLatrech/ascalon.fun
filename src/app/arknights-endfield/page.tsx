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
import { GameHubView } from '@/components/macro/GameHubView';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  ENDFIELD_BANNERS,
  ENDFIELD_FAQS,
  ENDFIELD_GAME,
  ENDFIELD_GUIDE_ARTICLES,
  ENDFIELD_OPERATORS,
  ENDFIELD_TEAMS,
  ENDFIELD_WEAPONS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Arknights: Endfield Wiki (Live) — 36 Operators Tier List & AIC Factory',
  description:
    'Arknights: Endfield English wiki: all 36 operators ranked (SSS Su, Lino, Okugi), SS+ meta picks, and Talos-II AIC Factory guide.',
  path: '/arknights-endfield',
  ogImage: ENDFIELD_GAME.bannerUrl,
  ogImageAlt: 'Arknights: Endfield Strategy Wiki',
  type: 'website',
  keywords: [
    'Arknights Endfield wiki',
    'Arknights Endfield tier list',
    'Arknights Endfield Su Lino Okugi',
    'Arknights Endfield AIC Factory',
  ],
});

export default function EndfieldHubPage() {
  const opMap = new Map(ENDFIELD_OPERATORS.map((o) => [o.slug, o]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'WebPage',
        url: `${SITE_URL}/arknights-endfield`,
        name: 'Arknights: Endfield Strategy Wiki & Operator Hub',
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: ENDFIELD_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Arknights: Endfield Wiki', path: '/arknights-endfield' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="hub">
        <GameHubView
          title="Arknights: Endfield Strategy Wiki | Tier List & Guides"
          updatedAt={ENDFIELD_GAME.updatedAt}
          intro="Complete English wiki for Arknights: Endfield (ver1.7). Includes all 36 ranked Operators, Special Scout & Weapon Request evaluations, Talos-II AIC Factory automation layouts, endgame Arts squads, and gift codes."
          menuItems={[
            {
              href: '/arknights-endfield/tier-list',
              label: 'Operator Tier List',
              imageUrl: '/banners/menu/endfield/tier-list.webp',
            },
            {
              href: '/arknights-endfield/reroll',
              label: 'Gacha & Reroll Guide',
              imageUrl: '/banners/menu/endfield/reroll.webp',
            },
            {
              href: '/arknights-endfield/weapons-gear',
              label: 'Weapons & Armor Sets',
              imageUrl: '/banners/menu/endfield/weapons-gear.webp',
            },
            {
              href: '/arknights-endfield/teams',
              label: 'Best Arts Squads',
              imageUrl: '/banners/menu/endfield/teams.webp',
            },
            {
              href: '/arknights-endfield/aic-factory',
              label: 'AIC Factory Blueprints',
              imageUrl: '/banners/menu/endfield/aic-factory.webp',
            },
            {
              href: '/arknights-endfield/codes',
              label: 'Active Gift Codes',
              imageUrl: '/banners/menu/endfield/codes.webp',
            },
          ]}
          gachaSectionTitle="Active ver1.7 Special Scouts & Weapon Requests"
          gachaMoreHref="/arknights-endfield/reroll"
          gachaMoreLabel="View Full Gacha Schedule & Reroll Tier List →"
          gachaBanners={ENDFIELD_BANNERS.slice(0, 3).map((b) => {
            const unit = b.featuredSlug ? opMap.get(b.featuredSlug) : undefined;
            return {
              id: b.id,
              title: b.title,
              href: '/arknights-endfield/reroll#gacha-schedule',
              bannerUrl: b.bannerUrl,
              rating: b.rating,
              badge: b.kind,
              period: b.period,
              featuredName: b.featuredLabel,
              featuredHref: unit ? `/arknights-endfield/operators/${unit.slug}` : '/arknights-endfield/reroll',
              featuredIconUrl: unit?.portraitUrl,
              note: b.note,
            };
          })}
          topCharactersTitle={`All ${ENDFIELD_OPERATORS.length} Operators Roster`}
          topCharactersHref="/arknights-endfield/tier-list"
          allCharactersHref="/arknights-endfield/operators"
          allCharactersLabel={`Browse All ${ENDFIELD_OPERATORS.length} Operators Directory →`}
          characterTierClass="text-yellow-300"
          topCharacters={ENDFIELD_OPERATORS.map((op) => ({
            slug: op.slug,
            name: op.name,
            portraitUrl: op.portraitUrl,
            href: `/arknights-endfield/operators/${op.slug}`,
            tier: op.tier,
          }))}
          itemStripTitle="Top Meta Weapons"
          itemStripHref="/arknights-endfield/weapons-gear"
          itemStrip={ENDFIELD_WEAPONS.slice(0, 5).map((wp) => ({
            href: `/arknights-endfield/weapons-gear#${wp.slug}`,
            name: wp.name,
            imageUrl: wp.imageUrl,
            rank: wp.tier,
            aspect: 'square',
          }))}
          teamsTitle="Best Party Formations"
          teamsHref="/arknights-endfield/teams"
          teams={ENDFIELD_TEAMS.slice(0, 3).map((team) => ({
            id: team.id,
            name: team.name,
            href: `/arknights-endfield/teams#${team.id}`,
            members: team.memberSlugs
              .map((s) => opMap.get(s))
              .filter((o): o is NonNullable<typeof o> => Boolean(o))
              .map((o) => ({ slug: o.slug, name: o.name, portraitUrl: o.portraitUrl })),
          }))}
          guidesTitle="AIC Factory, Gacha & Combat Guides"
          guidesBasePath="/arknights-endfield/guides"
          guidesMoreHref="/arknights-endfield/guides"
          guidesMoreLabel={`Browse All ${ENDFIELD_GUIDE_ARTICLES.length} Endfield Strategy Guides →`}
          guideArticles={ENDFIELD_GUIDE_ARTICLES.slice(0, 8)}
          faqs={ENDFIELD_FAQS}
        />
      </EndfieldShell>
    </>
  );
}
