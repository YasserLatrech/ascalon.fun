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
import { GameHubView } from '@/components/macro/GameHubView';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  ANANTA_CHARACTERS,
  ANANTA_FAQS,
  ANANTA_GALLERY,
  ANANTA_GAME,
  ANANTA_TEAMS,
  ANANTA_WEAPONS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'ANANTA Wiki (Project Mugen) — Jan 15 Launch, Characters & Specs',
  description:
    'ANANTA (formerly Project Mugen) English wiki & Jan 15, 2027 global launch hub: story-unlocked no-gacha roster (11 characters), Nova City & Chongxiao guide, combat, and PC specs.',
  path: '/ananta',
  ogImage: ANANTA_GAME.bannerUrl,
  ogImageAlt: 'ANANTA Launch Wiki & Strategy Hub',
  type: 'website',
  keywords: [
    'ANANTA wiki',
    'Project Mugen release date',
    'ANANTA characters',
    'ANANTA no gacha',
    'ANANTA PC system requirements',
  ],
});

export default function AnantaHubPage() {
  const charMap = new Map(ANANTA_CHARACTERS.map((c) => [c.slug, c]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'WebPage',
        url: `${SITE_URL}/ananta`,
        name: 'ANANTA Strategy Wiki & Global Launch Hub',
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: ANANTA_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'ANANTA Wiki', path: '/ananta' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AnantaShell activeNav="hub">
        <GameHubView
          title="ANANTA (Project Mugen) Wiki | Release & Strategy Guides"
          updatedAt={ANANTA_GAME.updatedAt}
          intro="Complete English wiki for ANANTA (Global Launch Jan 15, 2027). Features a 100% story-unlocked no-gacha playable roster of 11 agents, Nova City exploration & grappling mechanics, weapons/vehicles, squad synergies, and PC specs."
          menuItems={[
            {
              href: '/ananta/characters',
              label: '11 Playable Agents',
              imageUrl: ANANTA_CHARACTERS[0]?.portraitUrl || ANANTA_GAME.bannerUrl,
              objectPosition: 'object-top',
            },
            {
              href: '/ananta/weapons-gear',
              label: 'Weapons & Gear',
              imageUrl: '/banners/portraits/ananta/shi-ye.webp',
            },
            {
              href: '/ananta/teams',
              label: 'Best Squads',
              imageUrl: '/banners/games/ananta-2.webp',
            },
            {
              href: '/ananta/guides',
              label: 'Launch Guides',
              imageUrl: '/banners/games/ananta-3.webp',
            },
            {
              href: '/ananta/gameplay',
              label: 'No-Gacha Unlock System',
              imageUrl: '/banners/games/ananta-4.webp',
            },
            {
              href: '/ananta/pc-specs',
              label: 'PC System Requirements',
              imageUrl: ANANTA_GAME.bannerUrl,
            },
          ]}
          topCharactersTitle={`All ${ANANTA_CHARACTERS.length} Confirmed Playable Agents`}
          topCharactersHref="/ananta/characters"
          allCharactersHref="/ananta/characters"
          allCharactersLabel={`Browse All ${ANANTA_CHARACTERS.length} Playable Agents →`}
          characterTierClass="text-sky-300"
          topCharacters={ANANTA_CHARACTERS.map((char) => ({
            slug: char.slug,
            name: char.name,
            portraitUrl: char.portraitUrl,
            href: `/ananta/characters/${char.slug}`,
          }))}
          itemStripTitle="Featured Signature Kits"
          itemStripHref="/ananta/weapons-gear"
          itemStrip={ANANTA_WEAPONS.slice(0, 5).map((wp) => ({
            href: `/ananta/weapons-gear#${wp.slug}`,
            name: wp.name,
            imageUrl: wp.imageUrl,
            rank: wp.rarity,
            aspect: 'square',
          }))}
          teamsTitle="Best Party Formations"
          teamsHref="/ananta/teams"
          teams={ANANTA_TEAMS.slice(0, 3).map((team) => ({
            id: team.id,
            name: team.name,
            href: `/ananta/teams#${team.id}`,
            members: team.memberSlugs
              .map((slug) => charMap.get(slug))
              .filter((c): c is NonNullable<typeof c> => Boolean(c))
              .map((c) => ({ slug: c.slug, name: c.name, portraitUrl: c.portraitUrl })),
          }))}
          galleryTitle="City & Gameplay Gallery"
          galleryItems={ANANTA_GALLERY}
          faqs={ANANTA_FAQS}
        />
      </AnantaShell>
    </>
  );
}
