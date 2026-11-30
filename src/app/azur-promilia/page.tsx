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
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import {
  AZUR_PROMILIA_CHARACTERS,
  AZUR_PROMILIA_FAQS,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_SELECTORS,
  AZUR_PROMILIA_TEAMS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Wiki (V1.0 Live) — 22 Characters Tier List & No-50/50 Pity',
  description:
    'Azur Promilia V1.0 English wiki synced with AppMedia: all 22 launch units ranked (SS Tushan Xiaoyu, Protagonist), 90/80 Observations pity (no 50/50), and Kibo guide.',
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
  const topUnits = AZUR_PROMILIA_CHARACTERS.filter(
    (char) => char.tier === 'SS' || char.tier === 'S',
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'WebPage',
        url: `${SITE_URL}/azur-promilia`,
        name: 'Azur Promilia Strategy Wiki & Version 1.0 Guide',
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: AZUR_PROMILIA_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Azur Promilia Wiki', path: '/azur-promilia' },
      ]),
    ],
  };

  const charMap = new Map(AZUR_PROMILIA_CHARACTERS.map((c) => [c.slug, c]));
  const tushan = charMap.get('tushan-xiaoyu');
  const maple = charMap.get('maple');
  const topTeams = AZUR_PROMILIA_TEAMS.slice(0, 3);

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="hub">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="hub"
            aspect="wide"
            bannerUrl={AZUR_PROMILIA_GAME.bannerUrl}
            bannerAlt="Azur Promilia"
            title="Azur Promilia Wiki"
            badge="V1.0 Live Asia"
            badgeClass="bg-emerald-400 text-slate-950"
            iconUrl={AZUR_PROMILIA_GAME.iconUrl}
            iconBorderClass="border-emerald-400/70"
            ctaHref="/azur-promilia/tier-list"
            ctaLabel={`Tier List (${AZUR_PROMILIA_CHARACTERS.length}) →`}
            ctaClass="bg-emerald-400 text-slate-950 hover:bg-emerald-300"
            objectPositionClass="object-[48%_18%]"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Launch Roster</div>
              <div className="text-sm font-black text-emerald-300">{AZUR_PROMILIA_CHARACTERS.length} Characters</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Character Pity</div>
              <div className="text-sm font-black text-white">90 · No 50/50</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Asia V1.0</div>
              <div className="text-sm font-black text-white">Nov 26, 2026</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Global Beta</div>
              <div className="text-sm font-black text-white">Summer 2027</div>
            </div>
          </div>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">SS &amp; S-Tier Launch Leaders</h2>
              <Link
                prefetch={false}
                href="/azur-promilia/tier-list"
                className="text-xs font-bold text-emerald-300 hover:underline"
              >
                All {AZUR_PROMILIA_CHARACTERS.length} Characters →
              </Link>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
              {topUnits.map((char) => (
                <Link
                  key={char.slug}
                  prefetch={false}
                  href={`/azur-promilia/characters/${char.slug}`}
                  className="group flex flex-col overflow-hidden rounded-lg border border-[#243049] bg-[#0b111e] hover:border-emerald-400/70"
                >
                  <div className="aspect-square overflow-hidden bg-[#0b111e]">
                    <img
                      src={char.portraitUrl}
                      alt={char.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <div className="border-t border-[#1e293b] bg-[#0e1526] px-1.5 py-1">
                    <div className="truncate text-[11px] font-extrabold text-white">{char.name}</div>
                    <div className="truncate text-[9.5px] font-bold text-emerald-300">
                      {char.tier} · {char.role}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* AppMedia Quick Strategy Menu */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2">
            <h2 className="text-sm font-black text-white">Strategy Index &amp; Rankings</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { href: '/azur-promilia/tier-list', title: `V1.0 Tier List (${AZUR_PROMILIA_CHARACTERS.length})`, sub: 'SS Tushan Xiaoyu & launch cast' },
                { href: '/azur-promilia/reroll', title: 'Reroll Ranking', sub: 'Peach Blossom Pact priority' },
                { href: '/azur-promilia/teams', title: `Best Teams (${AZUR_PROMILIA_TEAMS.length})`, sub: '3-unit & Kibo meta squads' },
                { href: '/azur-promilia/selectors', title: `5★ Selectors (${AZUR_PROMILIA_SELECTORS.length})`, sub: 'Standard Char & Anima picks' },
                { href: '/azur-promilia/anima-kibo', title: 'Anima & Kibo', sub: 'Weapon tiers & Kibo guide' },
                { href: '/azur-promilia/guides', title: 'Content Guides', sub: 'Endgame, Homestead & Break' },
              ].map((nav) => (
                <Link
                  key={nav.href}
                  prefetch={false}
                  href={nav.href}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[#243049] bg-[#0b111e] px-3 py-2.5 hover:border-emerald-400/70 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs sm:text-[13px] font-black text-emerald-300">{nav.title}</div>
                    <div className="truncate text-[11px] text-[#9fb3d1]">{nav.sub}</div>
                  </div>
                  <span className="shrink-0 text-xs font-black text-emerald-300">→</span>
                </Link>
              ))}
            </div>
          </section>

          {/* Featured Launch Pickup & No-50/50 Observations */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">Active Observation Banner · Peach Blossom Pact</h2>
              <Link prefetch={false} href="/azur-promilia/reroll" className="text-xs font-bold text-emerald-300 hover:underline">
                Reroll &amp; Pull Priority →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 items-stretch">
              <div className="md:col-span-2 flex flex-wrap sm:flex-nowrap items-center gap-3 rounded-lg border border-emerald-500/35 bg-[#0b111e] p-3">
                {tushan && (
                  <img
                    src={tushan.portraitUrl}
                    alt={tushan.name}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 shrink-0 rounded-lg border border-emerald-400/60 object-cover object-top"
                  />
                )}
                {maple && (
                  <img
                    src={maple.portraitUrl}
                    alt={maple.name}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 shrink-0 rounded-lg border border-[#2d3c5c] object-cover object-top"
                  />
                )}
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded bg-emerald-400 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
                      NO 50/50 · 90 PITY
                    </span>
                    <span className="text-xs font-black text-white">Tushan Xiaoyu + Maple Rate-Up</span>
                  </div>
                  <p className="text-xs text-[#cbd5e1] leading-relaxed">
                    Limited Wind/Light hypercarry guaranteed on your first 5★ (90 hard pity). Maple boosts Wind Sigil speed cleanly alongside Protagonist.
                  </p>
                </div>
              </div>

              <Link
                prefetch={false}
                href="/azur-promilia/selectors"
                className="flex flex-col justify-between rounded-lg border border-[#222d44] bg-[#0b111e] p-3 hover:border-emerald-400/70 transition-colors"
              >
                <div>
                  <div className="text-[10.5px] font-black uppercase text-emerald-300">Standard Selectors</div>
                  <div className="mt-0.5 text-sm font-black text-white">5★ Character &amp; Anima</div>
                  <p className="mt-1 text-[11px] text-[#9fb3d1]">
                    Best pairs: Morwyn + Metsa, Rubina + Luruka, Shalle + Abby.
                  </p>
                </div>
                <span className="mt-2 text-xs font-bold text-emerald-300">Open Priority Table →</span>
              </Link>
            </div>
          </section>

          {/* Top Meta Squads Preview */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">Top V1.0 Party Formations</h2>
              <Link prefetch={false} href="/azur-promilia/teams" className="text-xs font-bold text-emerald-300 hover:underline">
                All {AZUR_PROMILIA_TEAMS.length} Teams →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {topTeams.map((team) => {
                const members = [team.mainSlug, team.subSlug, team.supportSlug]
                  .map((s) => charMap.get(s))
                  .filter((m): m is NonNullable<typeof m> => Boolean(m));
                return (
                  <Link
                    key={team.id}
                    prefetch={false}
                    href={`/azur-promilia/teams#${team.id}`}
                    className="rounded-lg border border-[#222d44] bg-[#0b111e] p-2.5 hover:border-emerald-400/70 transition-colors space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-black text-white">{team.name}</span>
                      <span className="shrink-0 rounded bg-emerald-400/20 px-1.5 py-0.5 text-[9.5px] font-black text-emerald-300">
                        {team.badge}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {members.map((m) => (
                        <div key={m.slug} className="text-center">
                          <img
                            src={m.portraitUrl}
                            alt={m.name}
                            loading="lazy"
                            decoding="async"
                            className="aspect-square w-full rounded border border-[#2d3c5c] object-cover object-top"
                          />
                          <div className="mt-0.5 truncate text-[9.5px] font-bold text-[#e2e8f0]">{m.name}</div>
                        </div>
                      ))}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-1.5">
            <h2 className="text-xs font-black uppercase tracking-wide text-[#9fb3d1]">Quick FAQ</h2>
            {AZUR_PROMILIA_FAQS.map((faq) => (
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
      </AzurPromiliaShell>
    </>
  );
}
