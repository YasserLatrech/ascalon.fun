import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { JsonLd } from '@/components/micro/JsonLd';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { EndfieldShell } from '@/components/EndfieldShell';
import { ENDFIELD_GAME, ENDFIELD_OPERATORS, ENDFIELD_TEAMS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Arknights: Endfield Best Teams & Elemental Squads (9 Comps)',
  description:
    'AppMedia-synced Arknights: Endfield best 4-operator teams: Minho Arts Meta, Su Cryo Hypercarry, Okugi Universal Arts, Kay-chan ver1.7 Nature, Mi Fu Physical & F2P starter.',
  path: '/arknights-endfield/teams',
  ogImage: ENDFIELD_GAME.bannerUrl,
  ogImageAlt: 'Arknights: Endfield Best Team Formations',
  type: 'article',
  keywords: [
    'Arknights Endfield best teams',
    'Endfield Minho Arts team',
    'Endfield Su Cryo team',
    'Endfield party comps',
  ],
});

const ELEMENT_BADGE: Record<string, string> = {
  Electric: 'bg-yellow-400/90 text-slate-950',
  Cryo: 'bg-cyan-400/90 text-slate-950',
  Nature: 'bg-emerald-400/90 text-slate-950',
  Heat: 'bg-orange-500/90 text-white',
  Physical: 'bg-stone-300/90 text-slate-950',
};

export default function EndfieldTeamsPage() {
  const opMap = new Map(ENDFIELD_OPERATORS.map((op) => [op.slug, op]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Arknights: Endfield Best 4-Operator Team Formations (9 Meta Squads)',
        url: `${SITE_URL}/arknights-endfield/teams`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Arknights: Endfield Wiki', path: '/arknights-endfield' },
        { name: 'Best Teams', path: '/arknights-endfield/teams' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="teams" breadcrumbLabel="Best Teams">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={ENDFIELD_GAME.bannerUrl}
            bannerAlt="Arknights: Endfield Best Teams"
            eyebrow="AppMedia Sync · ver1.7"
            eyebrowClass="text-yellow-300"
            title="Best 4-Operator Team Formations"
            badge={`${ENDFIELD_TEAMS.length} Meta Squads`}
            badgeClass="bg-yellow-400 text-slate-950"
            metaNote="Electric · Cryo · Nature · Heat · Physical"
            objectPositionClass="object-[50%_22%]"
          />

          <div className="space-y-2.5">
            {ENDFIELD_TEAMS.map((team) => {
              const members = team.memberSlugs
                .map((slug) => opMap.get(slug))
                .filter((m): m is NonNullable<typeof m> => Boolean(m));
              const subOp = team.substituteSlug ? opMap.get(team.substituteSlug) : undefined;
              return (
                <section
                  key={team.id}
                  id={team.id}
                  className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-black uppercase ${
                          ELEMENT_BADGE[team.elementFocus] || 'bg-slate-600 text-white'
                        }`}
                      >
                        {team.elementFocus}
                      </span>
                      <span className="rounded border border-yellow-400/40 bg-yellow-400/15 px-2 py-0.5 text-[10px] font-black text-yellow-300">
                        {team.badge}
                      </span>
                      <h2 className="text-sm sm:text-base font-black text-white">{team.name}</h2>
                    </div>
                    <Link
                      prefetch={false}
                      href="/arknights-endfield/tier-list"
                      className="text-[11px] font-bold text-yellow-300 hover:underline"
                    >
                      Inspect Kits →
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {members.map((op, idx) => (
                      <Link
                        key={op.slug}
                        prefetch={false}
                        href={`/arknights-endfield/operators/${op.slug}`}
                        className="group flex items-center gap-2.5 rounded-lg border border-[#222d44] bg-[#0b111e] p-2 hover:border-yellow-400/70 transition-colors"
                      >
                        <img
                          src={op.portraitUrl}
                          alt={op.name}
                          loading="lazy"
                          decoding="async"
                          className="h-12 w-12 shrink-0 rounded-lg border border-[#2d3c5c] object-cover object-top bg-[#101829]"
                        />
                        <div className="min-w-0">
                          <div className="text-[9.5px] font-black uppercase text-yellow-300">
                            Slot {idx + 1} · {op.tier}
                          </div>
                          <div className="truncate text-xs font-extrabold text-white group-hover:text-yellow-300">
                            {op.name}
                          </div>
                          <div className="truncate text-[10.5px] text-[#9fb3d1]">{op.shortRole}</div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-[#1e293b] bg-[#0b111e] px-3 py-2 text-xs text-[#cbd5e1]">
                    <p className="leading-relaxed">
                      <strong className="text-white">Rotation:</strong> {team.rotationSummary}
                    </p>
                    {subOp && (
                      <div className="flex items-center gap-2 shrink-0 border-t sm:border-t-0 sm:border-l border-[#1e293b] pt-2 sm:pt-0 sm:pl-3">
                        <img
                          src={subOp.portraitUrl}
                          alt={subOp.name}
                          loading="lazy"
                          decoding="async"
                          className="h-8 w-8 rounded border border-[#2d3c5c] object-cover object-top"
                        />
                        <div className="text-[11px]">
                          <div className="font-extrabold text-sky-300">Flex: {subOp.name}</div>
                          <div className="text-[10px] text-[#9fb3d1] max-w-[230px] truncate">
                            {team.substituteNote}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </EndfieldShell>
    </>
  );
}
