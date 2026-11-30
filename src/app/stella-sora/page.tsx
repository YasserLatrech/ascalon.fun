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
import { StellaSoraShell } from '@/components/StellaSoraShell';
import {
  STELLA_SORA_CHARACTERS,
  STELLA_SORA_FAQS,
  STELLA_SORA_GAME,
  STELLA_SORA_TEAMS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Stella Sora Wiki (Yostar) — 20 Trekkers Tier List & Elemental Teams',
  description:
    'Stella Sora English wiki synced with AppMedia: all 20 Trekkers ranked (SS Firstlight Noya & Fuyuka), Start Dash reroll priority, 6 elemental 3-Trekker squads & serial codes.',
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
  const topTrekkers = STELLA_SORA_CHARACTERS.filter(
    (ch) => ch.tier === 'SS' || ch.tier === 'S'
  ).slice(0, 8);
  const charMap = new Map(STELLA_SORA_CHARACTERS.map((ch) => [ch.slug, ch]));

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
        <div className="space-y-3">
          <GameHeaderBanner
            variant="hub"
            aspect="video"
            bannerUrl={STELLA_SORA_GAME.bannerUrl}
            bannerAlt="Stella Sora"
            title="Stella Sora Wiki"
            subtitle="Trekker Tier List, Start Dash Reroll Priority, Elemental Teams & Serial Codes"
            iconUrl={STELLA_SORA_GAME.iconUrl}
            iconBorderClass="border-rose-400/70"
            ctaHref="/stella-sora/tier-list"
            ctaLabel="Tier List →"
            ctaClass="bg-[#fb7185] text-slate-950 hover:bg-rose-300"
            objectPositionClass="object-center"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Trekkers Ranked</div>
              <div className="text-sm font-black text-rose-300">{STELLA_SORA_CHARACTERS.length} Units</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">SS Carry Leaders</div>
              <div className="text-sm font-black text-amber-300">Firstlight Noya · Fuyuka</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Meta Squads</div>
              <div className="text-sm font-black text-sky-300">6 Elements</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Publisher</div>
              <div className="text-sm font-black text-white">Yostar</div>
            </div>
          </div>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">SS &amp; S-Tier Meta Trekkers</h2>
              <Link prefetch={false} href="/stella-sora/tier-list" className="text-xs font-bold text-rose-300 hover:underline">
                View All 20 →
              </Link>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {topTrekkers.map((ch) => (
                <Link
                  key={ch.slug}
                  prefetch={false}
                  href={`/stella-sora/characters/${ch.slug}`}
                  className="group overflow-hidden rounded-lg border border-[#243049] bg-[#0b111e] hover:border-rose-400/70 transition-colors"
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
                href="/stella-sora/tier-list"
                className="rounded-lg border border-rose-500/40 bg-[#0b111e] p-2.5 hover:border-rose-400 transition-colors"
              >
                <div className="text-xs font-black text-rose-300">Tier List</div>
                <div className="text-[11px] text-[#cbd5e1] mt-0.5">20 Trekkers (SS–B)</div>
              </Link>
              <Link
                prefetch={false}
                href="/stella-sora/reroll"
                className="rounded-lg border border-amber-500/40 bg-[#0b111e] p-2.5 hover:border-amber-400 transition-colors"
              >
                <div className="text-xs font-black text-amber-300">Start Dash Reroll</div>
                <div className="text-[11px] text-[#cbd5e1] mt-0.5">Chixia, Gerie, Nazuna</div>
              </Link>
              <Link
                prefetch={false}
                href="/stella-sora/teams"
                className="rounded-lg border border-sky-500/40 bg-[#0b111e] p-2.5 hover:border-sky-400 transition-colors"
              >
                <div className="text-xs font-black text-sky-300">Best Teams</div>
                <div className="text-[11px] text-[#cbd5e1] mt-0.5">6 Elemental Squads</div>
              </Link>
              <Link
                prefetch={false}
                href="/stella-sora/discs"
                className="rounded-lg border border-purple-500/40 bg-[#0b111e] p-2.5 hover:border-purple-400 transition-colors"
              >
                <div className="text-xs font-black text-purple-300">Loss Records</div>
                <div className="text-[11px] text-[#cbd5e1] mt-0.5">13 Discs Tiered</div>
              </Link>
              <Link
                prefetch={false}
                href="/stella-sora/guides"
                className="rounded-lg border border-indigo-500/40 bg-[#0b111e] p-2.5 hover:border-indigo-400 transition-colors"
              >
                <div className="text-xs font-black text-indigo-300">Tower &amp; Quiz</div>
                <div className="text-[11px] text-[#cbd5e1] mt-0.5">12 Quiz Keys &amp; Guides</div>
              </Link>
              <Link
                prefetch={false}
                href="/stella-sora/codes"
                className="rounded-lg border border-emerald-500/40 bg-[#0b111e] p-2.5 hover:border-emerald-400 transition-colors"
              >
                <div className="text-xs font-black text-emerald-300">Serial Codes</div>
                <div className="text-[11px] text-[#cbd5e1] mt-0.5">UID Exchange Guide</div>
              </Link>
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">Top Elemental 3-Trekker Squads</h2>
              <Link prefetch={false} href="/stella-sora/teams" className="text-xs font-bold text-rose-300 hover:underline">
                All 6 Elements →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {STELLA_SORA_TEAMS.slice(0, 3).map((team) => {
                const members = [team.mainSlug, ...team.supportSlugs];
                return (
                  <Link
                    key={team.id}
                    prefetch={false}
                    href={`/stella-sora/teams#${team.id}`}
                    className="rounded-lg border border-[#243049] bg-[#0b111e] p-3 hover:border-rose-400/60 transition-colors space-y-2"
                  >
                    <div>
                      <div className="text-xs font-black text-white truncate">{team.name}</div>
                      <div className="text-[10.5px] font-semibold text-rose-300">{team.elementFocus} Element</div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {members.map((slug) => {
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
                );
              })}
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2">
            <h2 className="text-sm font-black text-white">Quick FAQ</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {STELLA_SORA_FAQS.map((item) => (
                <div key={item.q} className="rounded-lg border border-[#1e293b] bg-[#0b111e] p-3">
                  <h3 className="text-xs font-black text-rose-300">{item.q}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#cbd5e1]">{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </StellaSoraShell>
    </>
  );
}
