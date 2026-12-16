import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';
import { GameHubView } from '@/components/macro/GameHubView';
import { JsonLd } from '@/components/micro/JsonLd';
import { NteShell } from '@/components/NteShell';
import {
  NTE_CHARACTERS,
  NTE_FAQS,
  NTE_GACHA_BANNERS,
  NTE_GAME,
  NTE_GUIDE_ARTICLES,
  NTE_TEAMS,
  NTE_WEAPONS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'NTE Wiki (Ver 1.4 Live) — 24 Espers Tier List, Teams & Codes',
  description:
    'NTE (Neverness to Everness) English strategy wiki: all 24 Espers ranked (SS Akane Rin, Blackbird, Zankou, Iroi, Lacrimosa), Reroll priority, 5 Meta Squads & active Square Stone codes.',
  path: '/nte',
  ogImage: NTE_GAME.bannerUrl,
  ogImageAlt: 'NTE Strategy Wiki',
  type: 'website',
  keywords: [
    'NTE wiki',
    'Neverness to Everness tier list',
    'NTE Akane Rin',
    'NTE redeem codes',
    'NTE best teams',
  ],
});

export default function NteHubPage() {
  const charMap = new Map(NTE_CHARACTERS.map((ch) => [ch.slug, ch]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'WebPage',
        url: `${SITE_URL}/nte`,
        name: 'NTE (Neverness to Everness) Strategy Wiki & Hub',
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: NTE_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'NTE Wiki', path: '/nte' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <NteShell activeNav="hub">
        <GameHubView
          title="NTE (Neverness to Everness) Wiki | Ver 1.4 Guides"
          updatedAt={NTE_GAME.patchLabel}
          intro="Complete English wiki for NTE (Neverness to Everness Ver 1.4). Covers all 24 Esper rankings, Akane Rin Limited Scout & B-Side of the Moon Arc Disc gacha evaluations, Reroll stopping lines, Sigil Overlay teams, and codes."
          menuItems={[
            {
              href: '/nte/tier-list',
              label: 'Esper Tier List',
              imageUrl: '/banners/menu/nte/tier-list.webp',
            },
            {
              href: '/nte/reroll',
              label: 'Reroll & Gacha Priority',
              imageUrl: '/banners/menu/nte/reroll.webp',
            },
            {
              href: '/nte/weapons-gear',
              label: 'Arc Discs & Gear Sets',
              imageUrl: '/banners/menu/nte/weapons-gear.webp',
            },
            {
              href: '/nte/teams',
              label: 'Best Elemental Teams',
              imageUrl: '/banners/menu/nte/teams.webp',
            },
            {
              href: '/nte/guides',
              label: 'Dusk Ring & Guides',
              imageUrl: '/banners/menu/nte/guides.webp',
            },
            {
              href: '/nte/codes',
              label: 'Redeem Codes',
              imageUrl: '/banners/menu/nte/codes.webp',
            },
          ]}
          gachaSectionTitle="Active Ver 1.4 Limited & Arc Disc Scouts"
          gachaMoreHref="/nte/reroll"
          gachaMoreLabel="Full Ver 1.4 Gacha Schedule & Reroll Guide →"
          gachaBanners={NTE_GACHA_BANNERS.map((banner, idx) => {
            const isWeapon = idx === 1;
            const akane = charMap.get('akane-rin');
            const sigDisc = NTE_WEAPONS[0];
            return {
              id: `nte-banner-${idx}`,
              title: banner.title,
              href: '/nte/reroll#gacha-schedule',
              bannerUrl: banner.bannerUrl,
              rating: banner.priority,
              badge: isWeapon ? 'Arc Disc' : 'Limited Esper',
              period: banner.window,
              featuredName: banner.featured,
              featuredHref: isWeapon ? '/nte/weapons-gear' : '/nte/characters/akane-rin',
              featuredIconUrl: isWeapon ? sigDisc?.imageUrl : akane?.portraitUrl,
              note: banner.summary,
            };
          })}
          topCharactersTitle={`All ${NTE_CHARACTERS.length} Espers Roster (Ver 1.4)`}
          topCharactersHref="/nte/tier-list"
          allCharactersHref="/nte/characters"
          allCharactersLabel={`Browse All ${NTE_CHARACTERS.length} Espers Directory →`}
          characterTierClass="text-purple-300"
          topCharacters={NTE_CHARACTERS.map((ch) => ({
            slug: ch.slug,
            name: ch.name,
            portraitUrl: ch.portraitUrl,
            href: `/nte/characters/${ch.slug}`,
            tier: ch.tier,
          }))}
          itemStripTitle="Top Arc Discs"
          itemStripHref="/nte/weapons-gear"
          itemStrip={NTE_WEAPONS.slice(0, 5).map((wp) => ({
            href: `/nte/weapons-gear#${wp.slug}`,
            name: wp.name,
            imageUrl: wp.imageUrl,
            rank: wp.tier,
            aspect: 'square',
          }))}
          teamsTitle="Best Party Formations"
          teamsHref="/nte/teams"
          teams={NTE_TEAMS.slice(0, 3).map((team) => ({
            id: team.id,
            name: team.name,
            href: `/nte/teams#${team.id}`,
            members: team.memberSlugs
              .map((slug) => charMap.get(slug))
              .filter((c): c is NonNullable<typeof c> => Boolean(c))
              .map((c) => ({ slug: c.slug, name: c.name, portraitUrl: c.portraitUrl })),
          }))}
          guidesTitle="Beginner, City Life & System Guides"
          guidesBasePath="/nte/guides"
          guidesMoreHref="/nte/guides"
          guidesMoreLabel={`Browse All ${NTE_GUIDE_ARTICLES.length} NTE Strategy Guides →`}
          guideArticles={NTE_GUIDE_ARTICLES.slice(0, 8)}
          faqs={NTE_FAQS}
        />
      </NteShell>
    </>
  );
}
