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
import { NteShell } from '@/components/NteShell';
import {
  NTE_CHARACTERS,
  NTE_CODES,
  NTE_FAQS,
  NTE_GAME,
  NTE_TEAMS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'NTE Wiki (Ver 1.4 Live) — 24 Espers Tier List, Teams & Codes',
  description:
    'NTE (Neverness to Everness) English strategy wiki: all 24 Espers ranked (SS Akane Rin, Blackbird, Zankou, Iroi, Lacrimosa), Reroll priority, 5 Meta Squads & active Square Stone codes.',
  path: '/nte',
  ogImage: NTE_GAME.bannerUrl,
  ogImageAlt: 'NTE Strategy Wiki',
  type: 'website',
  keywords: [
    'NTE wiki',
    'Neverness to Everness tier list',
    'NTE Akane Rin',
    'NTE redeem codes',
    'NTE best teams',
  ],
});

export default function NteHubPage() {
  const ssCharacters = NTE_CHARACTERS.filter((ch) => ch.tier === 'SS');
  const activeCodes = NTE_CODES.filter((c) => c.status === 'Active');
  const charMap = new Map(NTE_CHARACTERS.map((ch) => [ch.slug, ch]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'WebPage',
        url: `${SITE_URL}/nte`,
        name: 'NTE (Neverness to Everness) Strategy Wiki & Hub',
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: NTE_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'NTE Wiki', path: '/nte' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <NteShell activeNav="hub">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="hub"
            aspect="video"
            bannerUrl={NTE_GAME.bannerUrl}
            bannerAlt="NTE Neverness to Everness"
            title="NTE (Neverness to Everness) Wiki"
            subtitle="Ver 1.4 Esper Tier List, Esper Link Squads, Reroll Guide & Redeem Codes"
            iconUrl={NTE_GAME.iconUrl}
            iconBorderClass="border-purple-400/70"
            ctaHref="/nte/tier-list"
            ctaLabel="Tier List →"
            ctaClass="bg-[#c084fc] text-slate-950 hover:bg-purple-300"
            objectPositionClass="object-center"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Espers Ranked</div>
              <div className="text-sm font-black text-purple-300">{NTE_CHARACTERS.length} Units</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">SS Meta Leaders</div>
              <div className="text-sm font-black text-rose-300">{ssCharacters.length} SS Units</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Active Codes</div>
              <div className="text-sm font-black text-emerald-300">{activeCodes.length} Live</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Platforms</div>
              <div className="truncate text-sm font-black text-white">PC · PS5 · Mobile</div>
            </div>
          </div>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">SS-Tier Meta Leaders</h2>
              <Link prefetch={false} href="/nte/tier-list" className="text-xs font-bold text-purple-300 hover:underline">
                View All 24 →
              </Link>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {ssCharacters.map((ch) => (
                <Link
                  key={ch.slug}
                  prefetch={false}
                  href={`/nte/characters/${ch.slug}`}
                  className="group overflow-hidden rounded-lg border border-[#243049] bg-[#0b111e] hover:border-purple-400/70 transition-colors"
                >
                  <div className="aspect-square w-full overflow-hidden">
                    <img
                      src={ch.portraitUrl}
                      alt={ch.name}
                      className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="px-1.5 py-1">
                    <div className="truncate text-[10.5px] font-extrabold text-white">{ch.name}</div>
                    <div className="truncate text-[9px] text-[#9fb3d1]">{ch.element}</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
            <h2 className="text-sm font-black text-white">Strategy Index &amp; Rankings</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              <Link
                prefetch={false}
                href="/nte/tier-list"
                className="rounded-lg border border-purple-500/40 bg-[#0b111e] p-2.5 hover:border-purple-400 transition-colors"
              >
                <div className="text-xs font-black text-purple-300">Tier List</div>
                <div className="text-[11px] text-[#cbd5e1] mt-0.5">24 Espers (SS–B)</div>
              </Link>
              <Link
                prefetch={false}
                href="/nte/reroll"
                className="rounded-lg border border-amber-500/40 bg-[#0b111e] p-2.5 hover:border-amber-400 transition-colors"
              >
                <div className="text-xs font-black text-amber-300">Reroll Guide</div>
                <div className="text-[11px] text-[#cbd5e1] mt-0.5">SS Akane Rin Priority</div>
              </Link>
              <Link
                prefetch={false}
                href="/nte/teams"
                className="rounded-lg border border-sky-500/40 bg-[#0b111e] p-2.5 hover:border-sky-400 transition-colors"
              >
                <div className="text-xs font-black text-sky-300">Best Teams</div>
                <div className="text-[11px] text-[#cbd5e1] mt-0.5">5 Esper Link Squads</div>
              </Link>
              <Link
                prefetch={false}
                href="/nte/weapons-gear"
                className="rounded-lg border border-rose-500/40 bg-[#0b111e] p-2.5 hover:border-rose-400 transition-colors"
              >
                <div className="text-xs font-black text-rose-300">Weapons &amp; Gear</div>
                <div className="text-[11px] text-[#cbd5e1] mt-0.5">Arc Discs &amp; 4pc Sets</div>
              </Link>
              <Link
                prefetch={false}
                href="/nte/guides"
                className="rounded-lg border border-indigo-500/40 bg-[#0b111e] p-2.5 hover:border-indigo-400 transition-colors"
              >
                <div className="text-xs font-black text-indigo-300">Content Guides</div>
                <div className="text-[11px] text-[#cbd5e1] mt-0.5">Dusk Ring &amp; Banners</div>
              </Link>
              <Link
                prefetch={false}
                href="/nte/codes"
                className="rounded-lg border border-emerald-500/40 bg-[#0b111e] p-2.5 hover:border-emerald-400 transition-colors"
              >
                <div className="text-xs font-black text-emerald-300">Redeem Codes</div>
                <div className="text-[11px] text-[#cbd5e1] mt-0.5">{activeCodes.length} Active Codes</div>
              </Link>
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">Top Esper Link Party Formations</h2>
              <Link prefetch={false} href="/nte/teams" className="text-xs font-bold text-purple-300 hover:underline">
                Full Formations →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {NTE_TEAMS.slice(0, 3).map((team) => (
                <Link
                  key={team.id}
                  prefetch={false}
                  href={`/nte/teams#${team.id}`}
                  className="rounded-lg border border-[#243049] bg-[#0b111e] p-3 hover:border-purple-400/60 transition-colors space-y-2"
                >
                  <div>
                    <div className="text-xs font-black text-white truncate">{team.name}</div>
                    <div className="text-[10.5px] font-semibold text-purple-300">{team.reactionFocus}</div>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {team.memberSlugs.map((slug) => {
                      const ch = charMap.get(slug);
                      return (
                        <div key={slug} className="overflow-hidden rounded border border-[#1e293b]">
                          {ch && (
                            <img
                              src={ch.portraitUrl}
                              alt={ch.name}
                              className="aspect-square w-full object-cover object-top"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">Active Square Stone Codes</h2>
              <Link prefetch={false} href="/nte/codes" className="text-xs font-bold text-emerald-300 hover:underline">
                All Codes →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {activeCodes.slice(0, 3).map((entry) => (
                <div key={entry.code} className="rounded-lg border border-[#243049] bg-[#0b111e] p-2.5">
                  <div className="font-mono text-xs font-black text-emerald-300">{entry.code}</div>
                  <div className="mt-0.5 text-[11px] text-[#cbd5e1] line-clamp-2">{entry.rewards}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2">
            <h2 className="text-sm font-black text-white">Quick FAQ</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {NTE_FAQS.map((item) => (
                <div key={item.q} className="rounded-lg border border-[#1e293b] bg-[#0b111e] p-3">
                  <h3 className="text-xs font-black text-purple-300">{item.q}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#cbd5e1]">{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </NteShell>
    </>
  );
}
