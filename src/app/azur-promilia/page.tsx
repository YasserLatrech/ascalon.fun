import React from 'react';
import type { Metadata } from 'next';
import {
  buildGameHubJsonLd,
  buildPageMetadata,
} from '@/application/seo.service';
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import { GameHubView } from '@/components/macro/GameHubView';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  AZUR_PROMILIA_ANIMAS,
  AZUR_PROMILIA_CHARACTERS,
  AZUR_PROMILIA_FAQS,
  AZUR_PROMILIA_GACHA_SPECS,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_GUIDE_ARTICLES,
  AZUR_PROMILIA_TEAMS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Wiki (V1.0 Live) — 23 Characters Tier List & No-50/50 Pity',
  description:
    'Azur Promilia V1.0 English wiki: all 23 ranked units (SS Minamoto Chiyo, Tushan Xiaoyu, Rubina, Protagonist), 90/80 Observations pity (no 50/50), and Kibo guide.',
  path: '/azur-promilia',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia Strategy Wiki',
  type: 'website',
  keywords: [
    'Azur Promilia wiki',
    'Azur Promilia tier list',
    'Azur Promilia Tushan Xiaoyu',
    'Azur Promilia gacha pity',
    'Azur Promilia Kibo',
  ],
});

export default function AzurPromiliaHubPage() {
  const charMap = new Map(AZUR_PROMILIA_CHARACTERS.map((c) => [c.slug, c]));
  const chiyo = charMap.get('minamoto-chiyo');

  const jsonLd = buildGameHubJsonLd({
    gameSlug: 'azur-promilia',
    gameName: 'Azur Promilia',
    publisherName: 'Manjuu / Yostar',
    genre: ['Open-World Action RPG', 'Creature Companion RPG', 'Gacha RPG'],
    platforms: ['PC', 'PlayStation 5', 'iOS', 'Android'],
    path: '/azur-promilia',
    headline: 'Azur Promilia Strategy Wiki & Version 1.0 Guide',
    description:
      'Complete English wiki for Azur Promilia (V1.0): all 23 ranked units (SS Minamoto Chiyo, Tushan Xiaoyu, Rubina & Protagonist), zero-50/50 Observations gacha pity, Anima weapons, and Kibo companions.',
    imageUrl: AZUR_PROMILIA_GAME.bannerUrl,
    faqs: AZUR_PROMILIA_FAQS,
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="hub">
        <GameHubView
          title="Azur Promilia Strategy Wiki | V1.0 Tier List & Guides"
          updatedAt={AZUR_PROMILIA_GAME.updatedAt}
          intro="Complete English wiki for Azur Promilia (V1.0). Covers all 23 ranked units (SS Minamoto Chiyo, Tushan Xiaoyu, Rubina & Protagonist), zero-50/50 Observations gacha pity, 5★ Standard selector picks, Anima spirit builds, and Kibo companions."
          menuItems={[
            {
              href: '/azur-promilia/tier-list',
              label: 'Character Tier List',
              imageUrl: '/banners/menu/azur-promilia/tier-list.webp',
            },
            {
              href: '/azur-promilia/reroll',
              label: 'Reroll Priority Guide',
              imageUrl: '/banners/menu/azur-promilia/reroll.webp',
            },
            {
              href: '/azur-promilia/gacha-kibo',
              label: 'No-50/50 Gacha & Kibo',
              imageUrl: '/banners/menu/azur-promilia/gacha-kibo.webp',
            },
            {
              href: '/azur-promilia/anima-kibo',
              label: 'Anima & Sigil Sets',
              imageUrl: '/banners/menu/azur-promilia/anima-kibo.webp',
            },
            {
              href: '/azur-promilia/selectors',
              label: '5★ Selector Guide',
              imageUrl: '/banners/menu/azur-promilia/selectors.webp',
            },
            {
              href: '/azur-promilia/teams',
              label: 'Best Elemental Teams',
              imageUrl: '/banners/menu/azur-promilia/teams.webp',
            },
          ]}
          gachaSectionTitle="Active Observations Gacha Banners (No 50/50)"
          gachaMoreHref="/azur-promilia/reroll"
          gachaMoreLabel="Full V1.0 Gacha Rates & Reroll Guide →"
          gachaBanners={[
            {
              id: 'ap-destiny',
              title: 'Blade Concealing a Flame Heart',
              href: '/azur-promilia/reroll',
              bannerUrl: '/banners/gacha/azur-promilia/flame-heart-chiyo.webp',
              rating: '★★★★★',
              badge: '90 Pity · No 50/50',
              period: 'Dec 17, 2026 – Jan 5, 2027',
              featuredName: 'Minamoto Chiyo (SS Dark Burst)',
              featuredHref: '/azur-promilia/characters/minamoto-chiyo',
              featuredIconUrl: chiyo?.portraitUrl,
              note: AZUR_PROMILIA_GACHA_SPECS.characterBanner,
            },
            {
              id: 'ap-bond',
              title: 'Lone Sword to Its Sheath',
              href: '/azur-promilia/gacha-kibo',
              bannerUrl: '/banners/gacha/azur-promilia/lone-sword-anima.webp',
              rating: '★★★★★',
              badge: '80 Pity · No 50/50',
              period: 'Dec 17, 2026 – Jan 5, 2027',
              featuredName: 'Phantom Blade Slash (SS Burst Anima)',
              featuredHref: '/azur-promilia/anima-kibo#phantom-blade-slash',
              featuredIconUrl: '/banners/equipment/azur-promilia/phantom-blade-slash.webp',
              note: AZUR_PROMILIA_GACHA_SPECS.animaBanner,
            },
          ]}
          topCharactersTitle={`All ${AZUR_PROMILIA_CHARACTERS.length} Characters Roster (V1.0)`}
          topCharactersHref="/azur-promilia/tier-list"
          allCharactersHref="/azur-promilia/characters"
          allCharactersLabel={`Browse All ${AZUR_PROMILIA_CHARACTERS.length} Characters Directory →`}
          characterTierClass="text-emerald-300"
          topCharacters={AZUR_PROMILIA_CHARACTERS.map((char) => ({
            slug: char.slug,
            name: char.name,
            portraitUrl: char.portraitUrl,
            href: `/azur-promilia/characters/${char.slug}`,
            tier: char.tier,
          }))}
          itemStripTitle="Top Anima Weapons"
          itemStripHref="/azur-promilia/anima-kibo"
          itemStrip={AZUR_PROMILIA_ANIMAS.slice(0, 5).map((an) => ({
            href: `/azur-promilia/anima-kibo#${an.slug}`,
            name: an.name,
            imageUrl: an.imageUrl,
            rank: an.tier,
            aspect: 'square',
          }))}
          teamsTitle="Best Party Formations"
          teamsHref="/azur-promilia/teams"
          teams={AZUR_PROMILIA_TEAMS.slice(0, 3).map((team) => ({
            id: team.id,
            name: team.name,
            href: `/azur-promilia/teams#${team.id}`,
            members: [team.mainSlug, team.subSlug, team.supportSlug]
              .map((s) => charMap.get(s))
              .filter((c): c is NonNullable<typeof c> => Boolean(c))
              .map((c) => ({ slug: c.slug, name: c.name, portraitUrl: c.portraitUrl })),
          }))}
          guidesTitle="Selector & Event Strategy Guides"
          guidesBasePath="/azur-promilia/guides"
          guidesMoreHref="/azur-promilia/guides"
          guidesMoreLabel={`Browse All ${AZUR_PROMILIA_GUIDE_ARTICLES.length} Azur Promilia Guides →`}
          guideArticles={AZUR_PROMILIA_GUIDE_ARTICLES}
          faqs={AZUR_PROMILIA_FAQS}
        />
      </AzurPromiliaShell>
    </>
  );
}
