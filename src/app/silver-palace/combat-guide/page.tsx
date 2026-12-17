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
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import { SILVER_PALACE_COMBAT_MECHANICS, SILVER_PALACE_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Silver Palace Combat & Detective Mechanics Guide — Parry & Swaps',
  description:
    'Learn Silver Palace combat mechanics ahead of Dec 14 launch: Builder/Spender character gauges, Parry & Dodge timing, Toughness Break Executions, Tactical Assault swaps, and Curious Deductions.',
  path: '/silver-palace/combat-guide',
  ogImage: SILVER_PALACE_GAME.bannerUrl,
  ogImageAlt: 'Silver Palace Combat and Gameplay Guide',
  type: 'article',
  keywords: [
    'Silver Palace combat guide',
    'Silver Palace parry execution',
    'Silver Palace Curious Deductions',
    'Silver Palace Tactical Assault',
  ],
});

export default function SilverPalaceCombatGuidePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Silver Palace Combat Loop, Parry, Swaps & Detective Investigation Guide',
        url: `${SITE_URL}/silver-palace/combat-guide`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Silver Palace Wiki', path: '/silver-palace' },
        { name: 'Combat Guide', path: '/silver-palace/combat-guide' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SilverPalaceShell activeNav="combat-guide" breadcrumbLabel="Combat Guide">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/silver-palace-wiki-hero.webp"
            bannerAlt="Silver Palace Combat"
            eyebrow="Action & Investigation"
            eyebrowClass="text-amber-300"
            title="Combat & Detective Mechanics"
            objectPositionClass="object-[50%_20%]"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {SILVER_PALACE_COMBAT_MECHANICS.map((mech, idx) => (
              <section
                key={mech.id}
                id={mech.id}
                className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-1.5"
              >
                <div className="text-[10px] font-black uppercase text-amber-300">
                  0{idx + 1} · Pillar
                </div>
                <h2 className="text-sm font-black text-white">{mech.title}</h2>
                <p className="text-xs text-[#cbd5e1] leading-relaxed">{mech.summary}</p>
              </section>
            ))}
          </div>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2">
            <h2 className="text-sm font-black text-white">
              Boss Break Rhythm &amp; Investigation Loop Summary
            </h2>
            <p className="geo-summary text-xs sm:text-[13px] text-[#cbd5e1] leading-relaxed">
              Consistent endgame clears in Silver Palace depend on weaving Builders to generate
              resources safely, triggering timed Parries and Dodges to shred boss Toughness bars,
              and swapping immediately into Spender finishers during Break Execution windows.
            </p>
          </section>
        </div>
      </SilverPalaceShell>
    </>
  );
}
