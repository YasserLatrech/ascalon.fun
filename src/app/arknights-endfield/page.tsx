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
import { EndfieldShell } from '@/components/EndfieldShell';
import {
  ENDFIELD_BANNERS,
  ENDFIELD_FAQS,
  ENDFIELD_GAME,
  ENDFIELD_OPERATORS,
  ENDFIELD_TEAMS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Arknights: Endfield Wiki (Live) — 35 Operators Tier List & AIC Factory',
  description:
    'Arknights: Endfield English wiki synced with AppMedia: all 35 operators ranked (SSS Su, Lino, Okugi), SS+ meta picks, and Talos-II AIC Factory guide.',
  path: '/arknights-endfield',
  ogImage: ENDFIELD_GAME.bannerUrl,
  ogImageAlt: 'Arknights: Endfield Strategy Wiki',
  type: 'website',
  keywords: [
    'Arknights Endfield wiki',
    'Arknights Endfield tier list',
    'Arknights Endfield Su Lino Okugi',
    'Arknights Endfield AIC Factory',
  ],
});

export default function EndfieldHubPage() {
  const topOperators = ENDFIELD_OPERATORS.filter(
    (op) => op.tier === 'SSS' || op.tier === 'SS+',
  ).slice(0, 7);
  const sssCount = ENDFIELD_OPERATORS.filter((op) => op.tier === 'SSS').length;
  const ssPlusCount = ENDFIELD_OPERATORS.filter((op) => op.tier === 'SS+').length;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'WebPage',
        url: `${SITE_URL}/arknights-endfield`,
        name: 'Arknights: Endfield Strategy Wiki & Operator Hub',
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: ENDFIELD_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Arknights: Endfield Wiki', path: '/arknights-endfield' },
      ]),
    ],
  };

  const opMap = new Map(ENDFIELD_OPERATORS.map((o) => [o.slug, o]));
  const featuredBanners = ENDFIELD_BANNERS.slice(0, 2);
  const topTeams = ENDFIELD_TEAMS.slice(0, 3);

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="hub">
        <div className="space-y-3">
          {/* Official Widescreen Hero */}
          <GameHeaderBanner
            variant="hub"
            aspect="wide"
            bannerUrl={ENDFIELD_GAME.bannerUrl}
            bannerAlt="Arknights: Endfield"
            title="Arknights: Endfield Wiki"
            badge="Global Live"
            badgeClass="bg-yellow-400 text-slate-950"
            iconUrl={ENDFIELD_GAME.iconUrl}
            iconBorderClass="border-yellow-400/70"
            ctaHref="/arknights-endfield/tier-list"
            ctaLabel={`Tier List (${ENDFIELD_OPERATORS.length}) →`}
            ctaClass="bg-yellow-400 text-slate-950 hover:bg-yellow-300"
            objectPositionClass="object-[50%_22%]"
          />

          {/* 4 Visual KPI Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Roster</div>
              <div className="text-sm font-black text-yellow-300">{ENDFIELD_OPERATORS.length} Operators</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">SSS / SS+ Meta</div>
              <div className="text-sm font-black text-rose-300">
                {sssCount} SSS · {ssPlusCount} SS+
              </div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Launch</div>
              <div className="text-sm font-black text-white">Jan 22 / Steam</div>
            </div>
            <div className="rounded-lg border border-[#243049] bg-[#111726] px-3 py-2">
              <div className="text-[10px] font-bold uppercase text-[#8fa3bf]">Platforms</div>
              <div className="text-sm font-black text-white">PC · PS5 · Mobile</div>
            </div>
          </div>

          {/* Visual SSS & SS+ Top Picks Strip */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">SSS &amp; SS+ Meta Leaders</h2>
              <Link
                prefetch={false}
                href="/arknights-endfield/tier-list"
                className="text-xs font-bold text-yellow-300 hover:underline"
              >
                All {ENDFIELD_OPERATORS.length} Operators →
              </Link>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
              {topOperators.map((op) => (
                <Link
                  key={op.slug}
                  prefetch={false}
                  href={`/arknights-endfield/operators/${op.slug}`}
                  className="group flex flex-col overflow-hidden rounded-lg border border-[#243049] bg-[#0b111e] hover:border-yellow-400/70"
                >
                    <div className="aspect-square overflow-hidden bg-[#0b111e]">
                    <img
                      src={op.portraitUrl}
                      alt={op.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <div className="border-t border-[#1e293b] bg-[#0e1526] px-1.5 py-1">
                    <div className="truncate text-[11px] font-extrabold text-white">
                      {op.name}
                    </div>
                    <div className="truncate text-[9.5px] font-bold text-yellow-300">
                      {op.tier} · {op.className}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* AppMedia Quick Strategy Menu (6 Hubs) */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2">
            <h2 className="text-sm font-black text-white">Strategy Index &amp; Rankings</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { href: '/arknights-endfield/tier-list', title: `Operator Tier List (${ENDFIELD_OPERATORS.length})`, sub: 'SSS–B interactive board' },
                { href: '/arknights-endfield/reroll', title: 'Reroll Ranking', sub: 'SS Minho & Su targets' },
                { href: '/arknights-endfield/teams', title: `Best Teams (${ENDFIELD_TEAMS.length})`, sub: 'Arts, Cryo, Heat & Physical' },
                { href: '/arknights-endfield/weapons-gear', title: 'Weapons & Gear', sub: 'SS–A weapons & 6 forged sets' },
                { href: '/arknights-endfield/guides', title: 'Content Guides', sub: 'Arts, Pity & Weekly Bosses' },
                { href: '/arknights-endfield/aic-factory', title: 'AIC Factory Guide', sub: 'Talos-II power & gear grid' },
              ].map((nav) => (
                <Link
                  key={nav.href}
                  prefetch={false}
                  href={nav.href}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[#243049] bg-[#0b111e] px-3 py-2.5 hover:border-yellow-400/70 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs sm:text-[13px] font-black text-yellow-300">{nav.title}</div>
                    <div className="truncate text-[11px] text-[#9fb3d1]">{nav.sub}</div>
                  </div>
                  <span className="shrink-0 text-xs font-black text-yellow-300">→</span>
                </Link>
              ))}
            </div>
          </section>

          {/* Live ver1.7 Active Banners */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">Live ver1.7 Special Scouts</h2>
              <Link prefetch={false} href="/arknights-endfield/reroll" className="text-xs font-bold text-yellow-300 hover:underline">
                Full Schedule &amp; Weapon Priority →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {featuredBanners.map((b) => {
                const feat = b.featuredSlug ? opMap.get(b.featuredSlug) : undefined;
                return (
                  <Link
                    key={b.id}
                    prefetch={false}
                    href="/arknights-endfield/reroll"
                    className="flex items-center gap-3 rounded-lg border border-[#222d44] bg-[#0b111e] p-2.5 hover:border-yellow-400/70 transition-colors"
                  >
                    {feat && (
                      <img
                        src={feat.portraitUrl}
                        alt={feat.name}
                        loading="lazy"
                        decoding="async"
                        className="h-12 w-12 shrink-0 rounded-lg border border-yellow-400/50 object-cover object-top"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-black text-white">{b.title}</span>
                        <span className="shrink-0 text-[10.5px] font-black text-yellow-300">{b.rating}</span>
                      </div>
                      <div className="truncate text-[11px] font-semibold text-sky-300">{b.featuredLabel}</div>
                      <div className="truncate text-[10.5px] text-[#9fb3d1]">{b.period}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Top Meta Squads Preview */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white">Top Elemental Party Formations</h2>
              <Link prefetch={false} href="/arknights-endfield/teams" className="text-xs font-bold text-yellow-300 hover:underline">
                All {ENDFIELD_TEAMS.length} Teams →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {topTeams.map((team) => {
                const ops = team.memberSlugs.map((s) => opMap.get(s)).filter((o): o is NonNullable<typeof o> => Boolean(o));
                return (
                  <Link
                    key={team.id}
                    prefetch={false}
                    href={`/arknights-endfield/teams#${team.id}`}
                    className="rounded-lg border border-[#222d44] bg-[#0b111e] p-2.5 hover:border-yellow-400/70 transition-colors space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-black text-white">{team.name}</span>
                      <span className="shrink-0 rounded bg-yellow-400/20 px-1.5 py-0.5 text-[9.5px] font-black text-yellow-300">
                        {team.badge}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {ops.map((m) => (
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

          {/* Collapsible FAQ */}
          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-1.5">
            <h2 className="text-xs font-black uppercase tracking-wide text-[#9fb3d1]">Quick FAQ</h2>
            {ENDFIELD_FAQS.map((faq) => (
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
      </EndfieldShell>
    </>
  );
}
