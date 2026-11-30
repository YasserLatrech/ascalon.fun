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
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import {
  AZUR_PROMILIA_CHARACTERS,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_TEAMS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Best Teams & 3-Unit Formations (V1.0)',
  description:
    'AppMedia-synced Azur Promilia best 3-unit teams: Tushan Xiaoyu Wind/Light Meta, Morwyn Electro Break, Rubina Crit Assault, Shalle Water Burst, Terara F2P & Kibo pairs.',
  path: '/azur-promilia/teams',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia Best Teams',
  type: 'article',
  keywords: [
    'Azur Promilia best teams',
    'Azur Promilia Tushan Xiaoyu team',
    'Azur Promilia Morwyn Rubina Shalle team',
  ],
});

const ELEMENT_BADGE: Record<string, string> = {
  Wind: 'bg-emerald-400/90 text-slate-950',
  Thunder: 'bg-violet-500/90 text-white',
  Fire: 'bg-orange-500/90 text-white',
  Water: 'bg-sky-400/90 text-slate-950',
  Ice: 'bg-cyan-300/90 text-slate-950',
};

export default function AzurPromiliaTeamsPage() {
  const charMap = new Map(AZUR_PROMILIA_CHARACTERS.map((c) => [c.slug, c]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Azur Promilia V1.0 Best 3-Unit Team Formations & Kibo Synergies',
        url: `${SITE_URL}/azur-promilia/teams`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Azur Promilia Wiki', path: '/azur-promilia' },
        { name: 'Best Teams', path: '/azur-promilia/teams' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="teams" breadcrumbLabel="Best Teams">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={AZUR_PROMILIA_GAME.bannerUrl}
            bannerAlt="Azur Promilia Best Teams"
            eyebrow="AppMedia Sync · V1.0 Formations"
            eyebrowClass="text-emerald-300"
            title="Best 3-Unit Teams & Kibo Pairs"
            badge={`${AZUR_PROMILIA_TEAMS.length} Meta Squads`}
            badgeClass="bg-emerald-400 text-slate-950"
            metaNote="Main Carry · Sub-DPS · Support"
            objectPositionClass="object-[48%_18%]"
          />

          <div className="space-y-2.5">
            {AZUR_PROMILIA_TEAMS.map((team) => {
              const slots = [
                { roleLabel: 'Main Carry', ch: charMap.get(team.mainSlug) },
                { roleLabel: 'Sub / Break', ch: charMap.get(team.subSlug) },
                { roleLabel: 'Support', ch: charMap.get(team.supportSlug) },
              ];
              const subChar = team.substituteSlug ? charMap.get(team.substituteSlug) : undefined;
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
                      <span className="rounded border border-emerald-400/40 bg-emerald-400/15 px-2 py-0.5 text-[10px] font-black text-emerald-300">
                        {team.badge}
                      </span>
                      <h2 className="text-sm sm:text-base font-black text-white">{team.name}</h2>
                    </div>
                    <span className="text-[11px] font-bold text-[#9fb3d1]">
                      Kibo: {team.kiboNote}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {slots.map(({ roleLabel, ch }) =>
                      ch ? (
                        <Link
                          key={ch.slug}
                          prefetch={false}
                          href={`/azur-promilia/characters/${ch.slug}`}
                          className="group flex items-center gap-2.5 rounded-lg border border-[#222d44] bg-[#0b111e] p-2 hover:border-emerald-400/70 transition-colors"
                        >
                          <img
                            src={ch.portraitUrl}
                            alt={ch.name}
                            loading="lazy"
                            decoding="async"
                            className="h-12 w-12 shrink-0 rounded-lg border border-[#2d3c5c] object-cover object-top bg-[#101829]"
                          />
                          <div className="min-w-0">
                            <div className="text-[9.5px] font-black uppercase text-emerald-300">
                              {roleLabel} · {ch.tier}
                            </div>
                            <div className="truncate text-xs font-extrabold text-white group-hover:text-emerald-300">
                              {ch.name}
                            </div>
                            <div className="truncate text-[10.5px] text-[#9fb3d1]">{ch.shortRole}</div>
                          </div>
                        </Link>
                      ) : null
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-[#1e293b] bg-[#0b111e] px-3 py-2 text-xs text-[#cbd5e1]">
                    <p className="leading-relaxed">
                      <strong className="text-white">Synergy:</strong> {team.summary}
                    </p>
                    {subChar && (
                      <div className="flex items-center gap-2 shrink-0 border-t sm:border-t-0 sm:border-l border-[#1e293b] pt-2 sm:pt-0 sm:pl-3">
                        <img
                          src={subChar.portraitUrl}
                          alt={subChar.name}
                          loading="lazy"
                          decoding="async"
                          className="h-8 w-8 rounded border border-[#2d3c5c] object-cover object-top"
                        />
                        <div className="text-[11px]">
                          <div className="font-extrabold text-sky-300">Flex Swap: {subChar.name}</div>
                          <div className="text-[10px] text-[#9fb3d1]">{subChar.shortRole}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </AzurPromiliaShell>
    </>
  );
}
