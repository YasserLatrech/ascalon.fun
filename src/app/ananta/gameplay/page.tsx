import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import { AnantaShell } from '@/components/AnantaShell';
import { ANANTA_GAME, ANANTA_SYSTEMS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'ANANTA No-Gacha Model, Traversal & Combat Systems Guide',
  description:
    'How ANANTA unlocks characters without gacha banners, stamina-free urban swinging and vehicles, real-time 4-character combat swaps, and Nova City vs Chongxiao exploration.',
  path: '/ananta/gameplay',
  ogImage: ANANTA_GAME.bannerUrl,
  ogImageAlt: 'ANANTA Gameplay and No-Gacha Guide',
  type: 'article',
  keywords: [
    'ANANTA no gacha',
    'ANANTA combat system',
    'ANANTA traversal',
    'Nova City Chongxiao',
  ],
});

export default function AnantaGameplayPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'ANANTA No-Gacha Monetization, Traversal & 4-Unit Combat Guide',
        url: `${SITE_URL}/ananta/gameplay`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'ANANTA Wiki', path: '/ananta' },
        { name: 'No-Gacha & Combat', path: '/ananta/gameplay' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AnantaShell activeNav="gameplay" breadcrumbLabel="Gameplay">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/ananta-wiki-hero.webp"
            bannerAlt="ANANTA Gameplay"
            eyebrow="No-Gacha Action RPG"
            eyebrowClass="text-sky-300"
            title="Traversal, Cities & Squad Combat"
            objectPositionClass="object-[55%_22%]"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {ANANTA_SYSTEMS.map((sys, idx) => (
              <section
                key={sys.id}
                id={sys.id}
                className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-1.5"
              >
                <div className="text-[10px] font-black uppercase text-sky-300">
                  0{idx + 1} Â· Core System
                </div>
                <h2 className="text-sm font-black text-white">{sys.title}</h2>
                <p className="text-xs text-[#cbd5e1] leading-relaxed">{sys.summary}</p>
              </section>
            ))}
          </div>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2">
            <h2 className="text-sm font-black text-white">
              Unlocking Characters Without Gacha &amp; Daily Exploration Flow
            </h2>
            <p className="geo-summary text-xs sm:text-[13px] text-[#cbd5e1] leading-relaxed">
              Unlike traditional character-banner RPGs, ANANTA lets players unlock playable
              investigators directly through story progression and district objectives across Nova
              City and Chongxiao, focusing optional monetization on cosmetics, outfits, and
              customizable vehicles instead of duplicate character pulls.
            </p>
            <p className="text-xs sm:text-[13px] text-[#cbd5e1] leading-relaxed">
              Stamina-free urban swinging and grappling keep district exploration fluid between
              missions, while four-unit squad switching lets teams chain crowd-control openers,
              elemental reactions, and burst finishers cleanly against elite street encounters.
            </p>
          </section>
        </div>
      </AnantaShell>
    </>
  );
}
