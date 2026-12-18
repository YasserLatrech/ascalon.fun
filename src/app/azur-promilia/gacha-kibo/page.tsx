import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import { GachaGuideView } from '@/components/macro/GachaGuideView';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  AZUR_PROMILIA_ANIMAS,
  AZUR_PROMILIA_CHARACTERS,
  AZUR_PROMILIA_GACHA_SPECS,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_SYSTEMS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Gacha System (No 50/50) & Kibo Companion Guide',
  description:
    'Complete Azur Promilia Observations gacha guide: 90-pull Destiny & 80-pull Bond hard pity with zero 50/50, open-world Starlink Kibo capture, Homestead farming & Sigil combat.',
  path: '/azur-promilia/gacha-kibo',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia Gacha and Kibo Guide',
  type: 'article',
  keywords: [
    'Azur Promilia gacha',
    'Azur Promilia no 50/50',
    'Azur Promilia Kibo',
    'Azur Promilia Homestead',
  ],
});

export default function AzurPromiliaGachaKiboPage() {
  const charMap = new Map(AZUR_PROMILIA_CHARACTERS.map((c) => [c.slug, c]));
  const tushan = charMap.get('tushan-xiaoyu');
  const rubina = charMap.get('rubina');
  const sigAnima = AZUR_PROMILIA_ANIMAS[0];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Azur Promilia Observations Gacha (No 50/50) & Kibo Systems Guide',
        url: `${SITE_URL}/azur-promilia/gacha-kibo`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Azur Promilia Wiki', path: '/azur-promilia' },
        { name: 'Gacha & Kibo', path: '/azur-promilia/gacha-kibo' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="gacha-kibo" breadcrumbLabel="Gacha & Kibo">
        <GachaGuideView
          eyebrow={`[Azur Promilia] ${AZUR_PROMILIA_GACHA_SPECS.systemName} System`}
          title="No-50/50 Observations Gacha, Pity Ceilings & Kibo Capture"
          updatedAt={AZUR_PROMILIA_GAME.updatedAt}
          eyecatchUrl="/banners/games/azur-promilia-wiki-hero.webp"
          eyecatchAlt="Azur Promilia Gacha and Kibo Guide"
          eyecatchObjectPosition="object-[35%_center]"
          intro="Complete guide to Azur Promilia's zero-50/50 Observations gacha banners, 50/200-pull Order selector milestones, Anima weapon pools, and 100% open-world Kibo companion catching."
          gachaBanners={[
            {
              id: 'destiny-obs',
              title: "Destiny Observation (Light's Memory)",
              href: '/azur-promilia/reroll',
              bannerUrl: '/banners/gacha/azur-promilia/peach-blossom-pact.webp',
              rating: 'â˜…â˜…â˜…â˜…â˜… Priority Pull',
              badge: '90 Pity Â· Zero 50/50',
              period: 'V1.0 Featured Limited Rotation',
              featuredName: 'Tushan Xiaoyu (SS Wind/Light Assault)',
              featuredHref: '/azur-promilia/characters/tushan-xiaoyu',
              featuredIconUrl: tushan?.portraitUrl,
              note: AZUR_PROMILIA_GACHA_SPECS.characterBanner,
            },
            {
              id: 'bond-obs',
              title: "Bond Observation (Dream's Memory)",
              href: '/azur-promilia/anima-kibo',
              bannerUrl: '/banners/gacha/azur-promilia/dreams-memory-anima.webp',
              rating: 'â˜…â˜…â˜…â˜…â˜† Anima Spirits',
              badge: '80 Pity Â· No 50/50',
              period: 'Ongoing Limited Anima Banner',
              featuredName: sigAnima?.name || 'Secret Ritual Under the Moon',
              featuredHref: '/azur-promilia/anima-kibo',
              featuredIconUrl: sigAnima?.imageUrl,
              note: AZUR_PROMILIA_GACHA_SPECS.animaBanner,
            },
            {
              id: 'order-obs',
              title: "Order Observation (Star's Memory)",
              href: '/azur-promilia/selectors',
              bannerUrl: '/banners/gacha/azur-promilia/order-observation.webp',
              rating: 'â˜…â˜…â˜…â˜†â˜† Selector Milestones',
              badge: '50 & 200 Pull Pick',
              period: 'Permanent Standard & Beginner Banner',
              featuredName: '5â˜… Selector (Rubina / Shalle / Luruka / Morwyn)',
              featuredHref: '/azur-promilia/selectors',
              featuredIconUrl: rubina?.portraitUrl,
              note: AZUR_PROMILIA_GACHA_SPECS.standardBanner,
            },
          ]}
          recommendTitle="Observations Gacha Key Takeaways"
          recommendPoints={[
            {
              highlight: 'Zero 50/50 Coin-Flip:',
              text: 'Your first 5â˜… on limited Destiny Observation banners is 100% guaranteed to be the featured character.',
            },
            {
              highlight: 'Beginner Discount + Selector:',
              text: 'Clear Beginner discount pulls (30 pulls for 24 tickets) and unlock Standard 5â˜… selector rewards at 50 & 200 pulls.',
            },
            {
              highlight: 'Zero Gacha for Kibo:',
              text: 'Kibo companions are caught natively with Starlink & Stella Cards in the world and never dilute gacha pools.',
            },
          ]}
          pityHeaders={['Observation Banner', 'Hard Pity', '50/50 Rule', 'Highlights']}
          pityRows={[
            ['Destiny (Character)', '90 Pulls', 'No 50/50 (Guaranteed Featured)', '~0.8% base 5â˜… rate'],
            ['Bond (Anima)', '80 Pulls', 'No 50/50 (Guaranteed Featured)', 'Focused limited Anima equipment'],
            ['Order (Standard)', 'Selector @ 50 & 200', 'Permanent Standard Pool', 'Beginner 30-pull discount for 24 tickets'],
          ]}
          extraTableTitle="Core Combat, Sigil & Kibo Companion Systems"
          extraTableHeaders={['Gameplay System', 'How It Works in Azur Promilia']}
          extraTableRows={AZUR_PROMILIA_SYSTEMS.map((sys) => [sys.title, sys.summary])}
        />
      </AzurPromiliaShell>
    </>
  );
}
