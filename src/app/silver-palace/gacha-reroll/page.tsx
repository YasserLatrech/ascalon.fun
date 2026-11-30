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
import {
  SILVER_PALACE_CHARACTERS,
  SILVER_PALACE_GACHA_SPECS,
  SILVER_PALACE_GAME,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Silver Palace Gacha System, 100-Pull Pity & Pre-Reg Rewards',
  description:
    'Complete Silver Palace Revelations gacha breakdown: 100-pull Repertoires character pity (no 50/50 structure), 80-pull Monologues Motive pity, carry-over rules, and Dec 14 pre-registration rewards.',
  path: '/silver-palace/gacha-reroll',
  ogImage: SILVER_PALACE_GAME.bannerUrl,
  ogImageAlt: 'Silver Palace Gacha System and Pity Guide',
  type: 'article',
  keywords: [
    'Silver Palace gacha',
    'Silver Palace pity',
    'Silver Palace reroll',
    'Silver Palace pre-registration rewards',
  ],
});

export default function SilverPalaceGachaRerollPage() {
  const rerollTargets = SILVER_PALACE_CHARACTERS.filter(
    (c) => c.slug === 'cinderella' || c.slug === 'red-rose',
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Silver Palace Gacha System, Pity Rates & Pre-Registration Guide',
        url: `${SITE_URL}/silver-palace/gacha-reroll`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Silver Palace Wiki', path: '/silver-palace' },
        { name: 'Gacha & Pity', path: '/silver-palace/gacha-reroll' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SilverPalaceShell activeNav="gacha-reroll" breadcrumbLabel="Gacha & Pity">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="video"
            bannerUrl={SILVER_PALACE_GAME.bannerUrl}
            bannerAlt="Silver Palace Gacha"
            eyebrow={SILVER_PALACE_GACHA_SPECS.systemName}
            eyebrowClass="text-amber-300"
            title="100-Pull Guarantee & Reroll"
            objectPositionClass="object-[50%_20%]"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="rounded-xl border border-[#243049] bg-[#111726] p-3">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Characters</div>
              <div className="text-base font-black text-amber-300">100 Pity</div>
              <div className="text-[11px] text-[#cbd5e1]">
                {SILVER_PALACE_GACHA_SPECS.characterBannerName}
              </div>
            </div>
            <div className="rounded-xl border border-[#243049] bg-[#111726] p-3">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Motives</div>
              <div className="text-base font-black text-sky-300">80 Pity</div>
              <div className="text-[11px] text-[#cbd5e1]">
                {SILVER_PALACE_GACHA_SPECS.equipmentBannerName}
              </div>
            </div>
            <div className="rounded-xl border border-[#243049] bg-[#111726] p-3">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">4-Star Floor</div>
              <div className="text-base font-black text-white">Every 10</div>
              <div className="text-[11px] text-[#cbd5e1]">Guaranteed 4★+</div>
            </div>
            <div className="rounded-xl border border-[#243049] bg-[#111726] p-3">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Coin-Flip</div>
              <div className="text-base font-black text-emerald-300">No 50/50</div>
              <div className="text-[11px] text-[#cbd5e1]">Pooled + Carry-Over</div>
            </div>
          </div>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2.5">
            <h2 className="text-sm font-black text-white">Day-1 Reroll Priority</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {rerollTargets.map((char) => (
                <div
                  key={char.slug}
                  className="flex items-center gap-3 rounded-lg border border-[#222d44] bg-[#0b111e] p-2.5"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-amber-400/50 bg-[#101829]">
                    {char.portraitUrl ? (
                      <img
                        src={char.portraitUrl}
                        alt={char.name}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-sm font-black text-amber-300">
                        {char.betaTier}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
                        {char.betaTier}
                      </span>
                      <span className="truncate text-sm font-black text-white">{char.name}</span>
                      <span className="rounded bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                        {char.faction}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[#cbd5e1] mt-0.5 truncate">
                      {char.attribute} · {char.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2">
            <h2 className="text-sm font-black text-white">Pre-Registration Rewards</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SILVER_PALACE_GACHA_SPECS.preRegistrationRewards.map((reward) => (
                <div
                  key={reward}
                  className="rounded-lg border border-[#222d44] bg-[#0b111e] px-3 py-2 text-xs font-semibold text-[#dbe7f7]"
                >
                  <span className="text-amber-300 font-black mr-1.5">•</span>
                  {reward}
                </div>
              ))}
            </div>
          </section>
        </div>
      </SilverPalaceShell>
    </>
  );
}
