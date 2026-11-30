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
import { AnantaShell } from '@/components/AnantaShell';
import {
  ANANTA_CHARACTERS,
  ANANTA_FAQS,
  ANANTA_GALLERY,
  ANANTA_GAME,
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
  const confirmedUnits = ANANTA_CHARACTERS.filter(
    (c) => c.status === 'Confirmed Roster',
  );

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
        <div className="space-y-3">
          {/* Official Bridge Key-Art Hero */}
          <GameHeaderBanner
            variant="hub"
            aspect="video"
            bannerUrl={ANANTA_GAME.bannerUrl}
            bannerAlt="ANANTA"
            title="ANANTA Wiki"
            badge="Jan 15, 2027"
            badgeClass="bg-sky-400 text-slate-950"
            subtitle="11 story-unlocked operatives across Nova City & Chongxiao — zero character gacha."
            iconUrl={ANANTA_GAME.iconUrl}
            iconBorderClass="border-sky-400/70"
            ctaHref="/ananta/characters"
            ctaLabel="All Characters →"
            ctaClass="bg-sky-400 text-slate-950 hover:bg-sky-300"
            objectPositionClass="object-[55%_22%]"
          />

          {/* 4 Visual KPI Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Countdown</div>
              <div className="text-xs sm:text-sm font-black text-sky-300">
                <LiveJstCountdown targetIso={ANANTA_GAME.launchIso} compact />
              </div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Gacha</div>
              <div className="text-sm font-black text-emerald-300">No Char Gacha</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Roster</div>
              <div className="text-sm font-black text-white">{ANANTA_CHARACTERS.length} Characters</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">World</div>
              <div className="text-sm font-black text-white">Nova · Chongxiao</div>
            </div>
          </div>

          {/* Official Chongxiao & Nova City Gallery */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">Official Trailer &amp; City Previews</h2>
              <span className="text-[11px] font-semibold text-[#9fb3d1]">Naked Rain Studio</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {ANANTA_GALLERY.map((shot) => (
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

          {/* Confirmed Roster Chips */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">Confirmed Playable Squad</h2>
              <Link
                prefetch={false}
                href="/ananta/characters"
                className="text-xs font-bold text-sky-300 hover:underline"
              >
                All {ANANTA_CHARACTERS.length} Characters →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {confirmedUnits.map((char) => (
                <Link
                  key={char.slug}
                  prefetch={false}
                  href="/ananta/characters"
                  className="group overflow-hidden rounded-lg border border-[#243049] bg-[#0b111e] hover:border-sky-400/70 transition-colors"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-[#101829]">
                    {char.portraitUrl && (
                      <img
                        src={char.portraitUrl}
                        alt={char.name}
                        className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute top-1.5 left-1.5 rounded bg-sky-400 px-1.5 py-0.5 text-[9.5px] font-black text-slate-950 shadow">
                      {char.city === 'Chongxiao (Lingyun)' ? 'Chongxiao' : 'Nova City'}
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
              href="/ananta/characters"
              className="flex items-center justify-between rounded-xl border border-[#243049] bg-[#111726] px-3.5 py-2.5 hover:border-sky-400/70 transition-colors"
            >
              <div>
                <div className="text-sm font-black text-sky-300">Characters (11)</div>
                <div className="text-xs text-[#9fb3d1]">Squad &amp; factions browser</div>
              </div>
              <span className="text-sm font-black text-sky-300">→</span>
            </Link>
            <Link
              prefetch={false}
              href="/ananta/gameplay"
              className="flex items-center justify-between rounded-xl border border-[#243049] bg-[#111726] px-3.5 py-2.5 hover:border-sky-400/70 transition-colors"
            >
              <div>
                <div className="text-sm font-black text-sky-300">No-Gacha &amp; Combat</div>
                <div className="text-xs text-[#9fb3d1]">Swinging, vehicles &amp; swaps</div>
              </div>
              <span className="text-sm font-black text-sky-300">→</span>
            </Link>
            <Link
              prefetch={false}
              href="/ananta/pc-specs"
              className="flex items-center justify-between rounded-xl border border-[#243049] bg-[#111726] px-3.5 py-2.5 hover:border-sky-400/70 transition-colors"
            >
              <div>
                <div className="text-sm font-black text-sky-300">PC Specs</div>
                <div className="text-xs text-[#9fb3d1]">RTX / GTX &amp; 40 GB SSD</div>
              </div>
              <span className="text-sm font-black text-sky-300">→</span>
            </Link>
          </div>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-1.5">
            <h2 className="text-xs font-black uppercase tracking-wide text-[#9fb3d1]">Quick FAQ</h2>
            {ANANTA_FAQS.map((faq) => (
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
      </AnantaShell>
    </>
  );
}
