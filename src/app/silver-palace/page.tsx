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
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import {
  SILVER_PALACE_CHARACTERS,
  SILVER_PALACE_FAQS,
  SILVER_PALACE_GALLERY,
  SILVER_PALACE_GAME,
  SILVER_PALACE_GUIDE_ARTICLES,
  SILVER_PALACE_TEAMS,
  SILVER_PALACE_WEAPONS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Silver Palace Wiki — Dec 14 Release, Tier List, Gacha & Combat',
  description:
    'Silver Palace English wiki & Dec 14, 2026 launch guide: SS Launch Tier List (Cinderella, Gratia, Tinsley), 20 characters, Revelations 100-pull pity, and combat guide.',
  path: '/silver-palace',
  ogImage: SILVER_PALACE_GAME.bannerUrl,
  ogImageAlt: 'Silver Palace Strategy Wiki & Launch Hub',
  type: 'website',
  keywords: [
    'Silver Palace wiki',
    'Silver Palace tier list',
    'Silver Palace release date',
    'Silver Palace gacha pity',
    'Silver Palace characters',
  ],
});

export default function SilverPalaceHubPage() {
  const charMap = new Map(SILVER_PALACE_CHARACTERS.map((c) => [c.slug, c]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'WebPage',
        url: `${SITE_URL}/silver-palace`,
        name: 'Silver Palace Strategy Wiki & Global Launch Hub',
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: SILVER_PALACE_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Silver Palace Wiki', path: '/silver-palace' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SilverPalaceShell activeNav="hub">
        <GameHubView
          title="Silver Palace Strategy Wiki | Launch Tier List & Guides"
          updatedAt={SILVER_PALACE_GAME.updatedAt}
          intro="Complete English strategy wiki for Silver Palace (live globally Dec 14, 2026). Covers SS-A character rankings, 100-pull No-50/50 Revelations gacha pity, signature Motive weapons, Tactical Assault squads, and active redeem codes."
          menuItems={[
            {
              href: '/silver-palace/tier-list',
              label: 'Character Tier List',
              imageUrl: '/banners/menu/silver-palace/tier-list.webp',
            },
            {
              href: '/silver-palace/characters',
              label: `${SILVER_PALACE_CHARACTERS.length} Characters List`,
              imageUrl: '/banners/menu/silver-palace/characters.webp',
            },
            {
              href: '/silver-palace/gacha-reroll',
              label: '100-Pity Gacha & Reroll',
              imageUrl: '/banners/menu/silver-palace/gacha-reroll.webp',
            },
            {
              href: '/silver-palace/weapons-gear',
              label: 'Motives & Gear',
              imageUrl: '/banners/menu/silver-palace/weapons-gear.webp',
            },
            {
              href: '/silver-palace/teams',
              label: 'Best Squad Formations',
              imageUrl: '/banners/menu/silver-palace/teams.webp',
            },
            {
              href: '/silver-palace/combat-guide',
              label: 'Combat & Execution Guide',
              imageUrl: '/banners/menu/silver-palace/combat-guide.webp',
            },
          ]}
          gachaSectionTitle="Active Revelations Gacha Banners"
          gachaMoreHref="/silver-palace/gacha-reroll"
          gachaMoreLabel="Full 100-Pity Gacha & Day-1 Reroll Guide →"
          gachaBanners={[
            {
              id: 'sp-repertoires',
              title: 'Ants of Vengeance (Limited Repertoires)',
              href: '/silver-palace/gacha-reroll',
              bannerUrl: '/banners/gacha/silver-palace/ants-of-vengeance.webp',
              rating: '★★★★★ Must Pull',
              badge: '100 Pity · No 50/50',
              period: 'Dec 14, 2026 – Jan 4, 2027',
              featuredName: 'Cinderella + 4★ Argos & Firtho',
              featuredHref: '/silver-palace/characters/cinderella',
              featuredIconUrl: '/banners/portraits/silver-palace/cinderella.webp',
              note: 'Featured 5★ Ignis Striker Cinderella with rate-up 4★ Argos, Bentham & Firtho. 100 Revelations guarantee with carry-over.',
            },
            {
              id: 'sp-monologues',
              title: 'Her Heart, The Furnace Core (Limited Motive)',
              href: '/silver-palace/gacha-reroll#pity-rates',
              bannerUrl: '/banners/gacha/silver-palace/furnace-core-motive.webp',
              rating: '★★★★☆ After Unit',
              badge: '80 Pity Motive',
              period: 'Dec 14, 2026 – Jan 4, 2027',
              featuredName: 'Mystery of Flame in Stone (5★)',
              featuredHref: '/silver-palace/weapons-gear#mystery-of-flame-in-stone',
              featuredIconUrl: '/banners/equipment/silver-palace/mystery-of-flame-in-stone.webp',
              note: 'Signature Outlaw Motive tuned for Cinderella; 80-pull hard pity on limited 5★ Motives.',
            },
            {
              id: 'sp-beginner',
              title: 'A New Opening (Beginner 50-Pull Guarantee)',
              href: '/silver-palace/gacha-reroll#reroll-tier-list',
              bannerUrl: '/banners/gacha/silver-palace/new-opening-beginner.webp',
              rating: '★★★★☆ Starter',
              badge: '50-Pull ★5 Guarantee',
              period: 'Dec 14, 2026 – Permanent',
              featuredName: 'Gratia / Tinsley / Morgane / Rex / Cynthia II',
              featuredHref: '/silver-palace/characters/gratia',
              featuredIconUrl: '/banners/portraits/silver-palace/gratia.webp',
              note: 'Guaranteed 5★ unit within 50 pulls from Gratia, Tinsley, Morgane, Rex, or Cynthia II.',
            },
          ]}
          topCharactersTitle={`All ${SILVER_PALACE_CHARACTERS.length} Characters Roster`}
          topCharactersHref="/silver-palace/tier-list"
          allCharactersHref="/silver-palace/characters"
          allCharactersLabel={`Browse All ${SILVER_PALACE_CHARACTERS.length} Characters Directory →`}
          characterTierClass="text-amber-300"
          topCharacters={SILVER_PALACE_CHARACTERS.map((char) => ({
            slug: char.slug,
            name: char.name,
            portraitUrl: char.portraitUrl,
            href: `/silver-palace/characters/${char.slug}`,
            tier:
              char.betaTier === 'T0'
                ? 'SS'
                : char.betaTier === 'T0.5'
                ? 'S'
                : char.betaTier === 'TBA'
                ? 'TBA'
                : 'A',
          }))}
          itemStripTitle="Top 5★ Motive Weapons"
          itemStripHref="/silver-palace/weapons-gear"
          itemStrip={SILVER_PALACE_WEAPONS.slice(0, 5).map((wp) => ({
            href: `/silver-palace/weapons-gear#${wp.slug}`,
            name: wp.name,
            imageUrl: wp.imageUrl,
            rank: wp.tier,
            aspect: 'card',
          }))}
          teamsTitle="Best Party Formations"
          teamsHref="/silver-palace/teams"
          teams={SILVER_PALACE_TEAMS.slice(0, 3).map((team) => ({
            id: team.id,
            name: team.name,
            href: `/silver-palace/teams#${team.id}`,
            members: team.memberSlugs
              .map((slug) => charMap.get(slug))
              .filter((c): c is NonNullable<typeof c> => Boolean(c))
              .map((c) => ({ slug: c.slug, name: c.name, portraitUrl: c.portraitUrl })),
          }))}
          guidesTitle="Beginner & System Strategy Guides"
          guidesBasePath="/silver-palace/guides"
          guidesMoreHref="/silver-palace/guides"
          guidesMoreLabel={`Browse All ${SILVER_PALACE_GUIDE_ARTICLES.length} Silver Palace Guides →`}
          guideArticles={SILVER_PALACE_GUIDE_ARTICLES.slice(0, 8)}
          galleryTitle="Gameplay Gallery"
          galleryItems={SILVER_PALACE_GALLERY}
          faqs={SILVER_PALACE_FAQS}
        />
      </SilverPalaceShell>
    </>
  );
}
