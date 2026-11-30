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
import { NTE_CHARACTERS, NTE_GAME, NTE_TEAMS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'NTE Best Party Formations — 5 Meta Esper Link Squads',
  description:
    'Top Ver 1.4 party compositions for Neverness to Everness (NTE): Linko Mudburn Core, Zankou Iroi Mudburn, Iroi Surge Charge, Akane Rin Phase Hypercarry & Dark Break.',
  path: '/nte/teams',
  ogImage: NTE_GAME.bannerUrl,
  ogImageAlt: 'NTE Best Party Formations',
  type: 'article',
  keywords: ['NTE best teams', 'Neverness to Everness party formation', 'NTE Mudburn', 'NTE Surge Charge'],
});

export default function NteTeamsPage() {
  const charMap = new Map(NTE_CHARACTERS.map((ch) => [ch.slug, ch]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'NTE Best 4-Unit Party Formations & Esper Link Combos',
        url: `${SITE_URL}/nte/teams`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'NTE Wiki', path: '/nte' },
        { name: 'Best Teams', path: '/nte/teams' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <NteShell activeNav="teams" breadcrumbLabel="Best Teams">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="video"
            bannerUrl={NTE_GAME.bannerUrl}
            bannerAlt="NTE Best Party Formations"
            title="NTE Best 4-Esper Party Formations"
            metaNote="Meta Esper Link reaction squads synced with Ver 1.4 endgame clears."
            objectPositionClass="object-center"
          />

          <div className="space-y-3">
            {NTE_TEAMS.map((team) => {
              const subChar = team.substituteSlug ? charMap.get(team.substituteSlug) : undefined;
              return (
                <section
                  key={team.id}
                  id={team.id}
                  className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                    <div>
                      <h2 className="text-sm sm:text-base font-black text-white">{team.name}</h2>
                      <div className="text-xs font-semibold text-purple-300">{team.reactionFocus}</div>
                    </div>
                    <span className="text-xs font-bold text-[#9fb3d1]">{team.elementFocus} Core</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {team.memberSlugs.map((slug) => {
                      const ch = charMap.get(slug);
                      if (!ch) return null;
                      return (
                        <Link
                          key={slug}
                          prefetch={false}
                          href={`/nte/characters/${ch.slug}`}
                          className="group flex items-center gap-2 rounded-lg border border-[#243049] bg-[#0b111e] p-2 hover:border-purple-400/70 transition-colors"
                        >
                          <img
                            src={ch.portraitUrl}
                            alt={ch.name}
                            className="h-11 w-11 rounded-md border border-[#334155] object-cover object-top shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="truncate text-xs font-black text-white group-hover:text-purple-300">
                              {ch.name}
                            </div>
                            <div className="truncate text-[10px] text-[#9fb3d1]">
                              {ch.element} · {ch.role}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  <p className="text-xs leading-relaxed text-[#dbe7f7]">{team.rotationSummary}</p>

                  {team.substituteNote && (
                    <div className="flex items-center gap-2.5 rounded-lg border border-[#1e293b] bg-[#0b111e] p-2.5 text-xs text-[#cbd5e1]">
                      {subChar && (
                        <img
                          src={subChar.portraitUrl}
                          alt={subChar.name}
                          className="h-8 w-8 rounded border border-[#334155] object-cover object-top shrink-0"
                        />
                      )}
                      <div>
                        <strong className="text-amber-300">Substitute Option: </strong>
                        <span>{team.substituteNote}</span>
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      </NteShell>
    </>
  );
}
