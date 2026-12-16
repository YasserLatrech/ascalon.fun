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
import { StellaSoraShell } from '@/components/StellaSoraShell';
import {
  STELLA_SORA_CHARACTERS,
  STELLA_SORA_DISCS,
  STELLA_SORA_FAQS,
  STELLA_SORA_GAME,
  STELLA_SORA_GUIDE_ARTICLES,
  STELLA_SORA_TEAMS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Stella Sora Wiki (Yostar) — 41 Trekkers Tier List & Elemental Teams',
  description:
    'Stella Sora English wiki: all 41 Trekkers ranked (SS Firstlight Noya & Fuyuka), Start Dash reroll priority, 6 elemental 3-Trekker squads & serial codes.',
  path: '/stella-sora',
  ogImage: STELLA_SORA_GAME.bannerUrl,
  ogImageAlt: 'Stella Sora Strategy Wiki',
  type: 'website',
  keywords: [
    'Stella Sora wiki',
    'Stella Sora tier list',
    'Stella Sora Fuyuka Chitose',
    'Stella Sora teams',
    'Stella Sora codes',
  ],
});

export default function StellaSoraHubPage() {
  const charMap = new Map(STELLA_SORA_CHARACTERS.map((ch) => [ch.slug, ch]));
  const noya = charMap.get('origin-seina');
  const chixia = charMap.get('chixia');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'WebPage',
        url: `${SITE_URL}/stella-sora`,
        name: 'Stella Sora Strategy Wiki & Trekker Hub',
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: STELLA_SORA_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Stella Sora Wiki', path: '/stella-sora' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <StellaSoraShell activeNav="hub">
        <GameHubView
          title="Stella Sora Strategy Wiki | Trekker Tier List & Guides"
          updatedAt={STELLA_SORA_GAME.patchLabel}
          intro="Complete English strategy wiki for Yostar's Stella Sora. Covers all 41 ranked Trekkers (25 5★ + 16 4★), Start Dash Infinite Redraw & pickup gacha priority, top Loss Records (Discs), Star Tower event quizzes, and 6 elemental squads."
          menuItems={[
            {
              href: '/stella-sora/tier-list',
              label: 'Trekker Tier List',
              imageUrl: '/banners/menu/stella-sora/tier-list.webp',
            },
            {
              href: '/stella-sora/reroll',
              label: 'Start Dash & Gacha',
              imageUrl: '/banners/menu/stella-sora/reroll.webp',
            },
            {
              href: '/stella-sora/discs',
              label: 'Loss Records & Emblems',
              imageUrl: '/banners/menu/stella-sora/discs.webp',
            },
            {
              href: '/stella-sora/teams',
              label: 'Elemental Team Comps',
              imageUrl: '/banners/menu/stella-sora/teams.webp',
            },
            {
              href: '/stella-sora/guides',
              label: 'Star Tower Quiz & Guides',
              imageUrl: '/banners/menu/stella-sora/guides.webp',
            },
            {
              href: '/stella-sora/codes',
              label: 'Serial Codes & Archive',
              imageUrl: '/banners/menu/stella-sora/codes.webp',
            },
          ]}
          gachaSectionTitle="Active Pickup & Start Dash Infinite Redraw Gacha"
          gachaMoreHref="/stella-sora/reroll"
          gachaMoreLabel="Full Start Dash Reroll Tier List & Pull Guide →"
          gachaBanners={[
            {
              id: 'ss-pickup',
              title: 'Limited Pickup Gacha: Firstlight Noya',
              href: '/stella-sora/reroll',
              bannerUrl: '/banners/gacha/stella-sora/firstlight-noya.webp',
              rating: '★★★★★ Priority Pull',
              badge: 'Limited Trekker',
              period: 'Dec 2026 Featured Rotation',
              featuredName: 'Firstlight Noya (SS Light Main Attacker)',
              featuredHref: '/stella-sora/characters/origin-seina',
              featuredIconUrl: noya?.portraitUrl,
              note: 'Premier dual-stance Light Attacker scaling with Max HP and piercing enemy DEF.',
            },
            {
              id: 'ss-startdash',
              title: 'Start Dash Infinite Redraw Banner',
              href: '/stella-sora/reroll#reroll-tier-list',
              bannerUrl: '/banners/gacha/stella-sora/start-dash.webp',
              rating: '★★★★★ Must Optimize',
              badge: 'Infinite Redraw',
              period: 'Permanent Starter Banner',
              featuredName: 'Chixia / Gerie / Nazuna (SS Starter Picks)',
              featuredHref: '/stella-sora/characters/chixia',
              featuredIconUrl: chixia?.portraitUrl,
              note: 'Redraw cleanly after rolling your limited banner until securing Chixia, Gerie, or Nazuna.',
            },
          ]}
          topCharactersTitle={`All ${STELLA_SORA_CHARACTERS.length} Trekkers Roster & Ranking`}
          topCharactersHref="/stella-sora/tier-list"
          allCharactersHref="/stella-sora/characters"
          allCharactersLabel={`Browse All ${STELLA_SORA_CHARACTERS.length} Trekkers Directory →`}
          characterTierClass="text-rose-300"
          topCharacters={STELLA_SORA_CHARACTERS.map((ch) => ({
            slug: ch.slug,
            name: ch.name,
            portraitUrl: ch.portraitUrl,
            href: `/stella-sora/characters/${ch.slug}`,
            tier: ch.tier,
          }))}
          itemStripTitle="Top Loss Records (Discs)"
          itemStripHref="/stella-sora/discs"
          itemStrip={STELLA_SORA_DISCS.slice(0, 5).map((d) => ({
            href: `/stella-sora/discs#${d.slug}`,
            name: d.name,
            imageUrl: d.imageUrl,
            rank: d.tier,
            aspect: 'square',
          }))}
          teamsTitle="Best Elemental Squads"
          teamsHref="/stella-sora/teams"
          teams={STELLA_SORA_TEAMS.slice(0, 3).map((team) => ({
            id: team.id,
            name: team.name,
            href: `/stella-sora/teams#${team.id}`,
            members: [team.mainSlug, ...team.supportSlugs]
              .map((s) => charMap.get(s))
              .filter((c): c is NonNullable<typeof c> => Boolean(c))
              .map((c) => ({ slug: c.slug, name: c.name, portraitUrl: c.portraitUrl })),
          }))}
          guidesTitle="Star Tower, Gacha & Progression Guides"
          guidesBasePath="/stella-sora/guides"
          guidesMoreHref="/stella-sora/guides"
          guidesMoreLabel={`Browse All ${STELLA_SORA_GUIDE_ARTICLES.length} Stella Sora Strategy Guides →`}
          guideArticles={STELLA_SORA_GUIDE_ARTICLES.slice(0, 8)}
          faqs={STELLA_SORA_FAQS}
        />
      </StellaSoraShell>
    </>
  );
}
