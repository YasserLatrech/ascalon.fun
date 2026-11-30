import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  buildPublisherReference,
} from '@/application/seo.service';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import { LiveJstCountdown } from '@/components/micro/LiveJstCountdown';
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import {
  SILVER_PALACE_CHARACTERS,
  SILVER_PALACE_FAQS,
  SILVER_PALACE_GALLERY,
  SILVER_PALACE_GAME,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Silver Palace Wiki — Dec 14 Release, Tier List, Gacha & Combat',
  description:
    'Silver Palace English wiki & Dec 14, 2026 launch guide: CBT2 Beta Tier List (Cinderella, Red Rose, The Detective, Rex), 14 characters, Revelations 100-pull pity, and combat guide.',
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

const ATTR_BADGE: Record<string, string> = {
  Ignis: 'bg-orange-500 text-white',
  Glacies: 'bg-cyan-400 text-slate-950',
  Fulmen: 'bg-violet-500 text-white',
  Gravitas: 'bg-amber-400 text-slate-950',
  Variable: 'bg-slate-400 text-slate-950',
};

export default function SilverPalaceHubPage() {
  const spotlightUnits = SILVER_PALACE_CHARACTERS.filter(
    (c) => c.betaTier === 'T0' || c.betaTier === 'T0.5',
  );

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
        <div className="space-y-3">
          {/* Full-Bleed Official Key-Art Hero */}
          <GameHeaderBanner
            variant="hub"
            aspect="video"
            bannerUrl={SILVER_PALACE_GAME.bannerUrl}
            bannerAlt="Silver Palace"
            title="Silver Palace Wiki"
            badge="Dec 14 Launch"
            badgeClass="bg-amber-400 text-slate-950"
            subtitle="14 CBT2 units, 100-pull Revelations pity (no 50/50), and Unreal Engine 5 detective combat."
            iconUrl={SILVER_PALACE_GAME.iconUrl}
            iconBorderClass="border-amber-400/70"
            ctaHref="/silver-palace/tier-list"
            ctaLabel="Open Tier List →"
            ctaClass="bg-amber-400 text-slate-950 hover:bg-amber-300"
            objectPositionClass="object-[50%_20%]"
          />

          {/* 4 KPI Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Countdown</div>
              <div className="text-xs sm:text-sm font-black text-amber-300">
                <LiveJstCountdown targetIso={SILVER_PALACE_GAME.launchIso} compact />
              </div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Cast</div>
              <div className="text-sm font-black text-white">{SILVER_PALACE_CHARACTERS.length} Units</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Banner Pity</div>
              <div className="text-sm font-black text-amber-300">100 · No 50/50</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Engine</div>
              <div className="text-sm font-black text-white">UE5 Crossplay</div>
            </div>
          </div>

          {/* Official Gameplay Screenshots */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">Official Gameplay Showcase</h2>
              <span className="text-[11px] font-semibold text-[#9fb3d1]">Unreal Engine 5</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {SILVER_PALACE_GALLERY.map((shot) => (
                <div
                  key={shot.src}
                  className="relative aspect-video overflow-hidden rounded-lg border border-[#243049] bg-[#0b111e]"
                >
                  <img
                    src={shot.src}
                    alt={shot.label}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent px-2.5 py-1.5">
                    <div className="truncate text-[11px] font-bold text-white">{shot.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* T0 / T0.5 Priority Strip */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">T0 / T0.5 Beta Priorities</h2>
              <Link
                prefetch={false}
                href="/silver-palace/tier-list"
                className="text-xs font-bold text-amber-300 hover:underline"
              >
                Full Tier List ({SILVER_PALACE_CHARACTERS.length}) →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {spotlightUnits.map((char) => (
                <Link
                  key={char.slug}
                  prefetch={false}
                  href="/silver-palace/tier-list"
                  className="group overflow-hidden rounded-lg border border-[#243049] bg-[#0b111e] hover:border-amber-400/70 transition-colors"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-[#101829]">
                    {char.portraitUrl && (
                      <img
                        src={char.portraitUrl}
                        alt={char.name}
                        className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute top-1.5 left-1.5 rounded bg-amber-400 px-1.5 py-0.5 text-[9.5px] font-black text-slate-950 shadow">
                      {char.betaTier}
                    </span>
                    <span
                      className={`absolute top-1.5 right-1.5 rounded px-1.5 py-0.5 text-[9.5px] font-bold shadow ${
                        ATTR_BADGE[char.attribute] || 'bg-slate-600 text-white'
                      }`}
                    >
                      {char.attribute}
                    </span>
                  </div>
                  <div className="p-2">
                    <div className="truncate text-xs font-black text-white">{char.name}</div>
                    <div className="truncate text-[10.5px] text-[#9fb3d1]">
                      {char.shortRole || char.role}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Link
              prefetch={false}
              href="/silver-palace/characters"
              className="flex items-center justify-between rounded-xl border border-[#243049] bg-[#111726] px-3.5 py-2.5 hover:border-amber-400/70 transition-colors"
            >
              <div>
                <div className="text-sm font-black text-amber-300">Characters (14)</div>
                <div className="text-xs text-[#9fb3d1]">By style &amp; attribute</div>
              </div>
              <span className="text-sm font-black text-amber-300">→</span>
            </Link>
            <Link
              prefetch={false}
              href="/silver-palace/gacha-reroll"
              className="flex items-center justify-between rounded-xl border border-[#243049] bg-[#111726] px-3.5 py-2.5 hover:border-amber-400/70 transition-colors"
            >
              <div>
                <div className="text-sm font-black text-amber-300">Gacha &amp; Pity</div>
                <div className="text-xs text-[#9fb3d1]">100-pull Revelations rules</div>
              </div>
              <span className="text-sm font-black text-amber-300">→</span>
            </Link>
            <Link
              prefetch={false}
              href="/silver-palace/combat-guide"
              className="flex items-center justify-between rounded-xl border border-[#243049] bg-[#111726] px-3.5 py-2.5 hover:border-amber-400/70 transition-colors"
            >
              <div>
                <div className="text-sm font-black text-amber-300">Combat Guide</div>
                <div className="text-xs text-[#9fb3d1]">Parry, swaps &amp; executions</div>
              </div>
              <span className="text-sm font-black text-amber-300">→</span>
            </Link>
          </div>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-1.5">
            <h2 className="text-xs font-black uppercase tracking-wide text-[#9fb3d1]">Quick FAQ</h2>
            {SILVER_PALACE_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="rounded-lg border border-[#222d44] bg-[#0b111e] px-3 py-2 text-xs"
              >
                <summary className="cursor-pointer font-bold text-white">{faq.q}</summary>
                <p className="mt-1.5 text-[#cbd5e1] leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </section>
        </div>
      </SilverPalaceShell>
    </>
  );
}
