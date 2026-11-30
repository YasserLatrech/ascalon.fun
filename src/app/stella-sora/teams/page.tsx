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
  STELLA_SORA_GAME,
  STELLA_SORA_TEAMS,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Stella Sora Best Teams — 6 Elemental 3-Trekker Formations',
  description:
    'AppMedia-synced Stella Sora best party builds across Water (Chitose), Fire (Fuyuka), Light (Firstlight Noya), Wind (Nazuka), Earth (Sparkla) & Dark (Karin).',
  path: '/stella-sora/teams',
  ogImage: STELLA_SORA_GAME.bannerUrl,
  ogImageAlt: 'Stella Sora Best Party Formations',
  type: 'article',
  keywords: ['Stella Sora best teams', 'Stella Sora party build', 'Chitose Aqua', 'Fuyuka Fire'],
});

export default function StellaSoraTeamsPage() {
  const charMap = new Map(STELLA_SORA_CHARACTERS.map((ch) => [ch.slug, ch]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Stella Sora Best 3-Trekker Elemental Party Formations',
        url: `${SITE_URL}/stella-sora/teams`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Stella Sora Wiki', path: '/stella-sora' },
        { name: 'Best Teams', path: '/stella-sora/teams' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <StellaSoraShell activeNav="teams" breadcrumbLabel="Best Teams">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="video"
            bannerUrl={STELLA_SORA_GAME.bannerUrl}
            bannerAlt="Stella Sora Best Teams"
            title="Stella Sora Best 3-Trekker Teams"
            metaNote="1 Main Carry + 2 matching-element Supports across all 6 attributes."
            objectPositionClass="object-center"
          />

          <div className="space-y-3">
            {STELLA_SORA_TEAMS.map((team) => {
              const slots = [
                { roleLabel: 'Main', slug: team.mainSlug },
                { roleLabel: 'Support 1', slug: team.supportSlugs[0] },
                { roleLabel: 'Support 2', slug: team.supportSlugs[1] },
              ];
              const subChar = team.substituteSlug ? charMap.get(team.substituteSlug) : undefined;
              return (
                <section
                  key={team.id}
                  id={team.id}
                  className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                    <h2 className="text-sm sm:text-base font-black text-white">{team.name}</h2>
                    <span className="text-xs font-bold text-rose-300">{team.elementFocus} Element</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {slots.map((slot) => {
                      const ch = slot.slug ? charMap.get(slot.slug) : undefined;
                      if (!ch) return null;
                      return (
                        <Link
                          key={`${team.id}-${slot.roleLabel}`}
                          prefetch={false}
                          href={`/stella-sora/characters/${ch.slug}`}
                          className="group flex items-center gap-2.5 rounded-lg border border-[#243049] bg-[#0b111e] p-2 hover:border-rose-400/70 transition-colors"
                        >
                          <img
                            src={ch.portraitUrl}
                            alt={ch.name}
                            className="h-12 w-12 rounded-md border border-[#334155] object-cover object-top shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-[10px] font-bold uppercase text-rose-300">{slot.roleLabel}</div>
                            <div className="truncate text-xs font-black text-white group-hover:text-rose-300">
                              {ch.name}
                            </div>
                            <div className="truncate text-[10px] text-[#9fb3d1]">{ch.shortRole}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  <p className="text-xs leading-relaxed text-[#dbe7f7]">{team.buildNotes}</p>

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
                        <strong className="text-amber-300">Flex Alternative: </strong>
                        <span>{team.substituteNote}</span>
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      </StellaSoraShell>
    </>
  );
}
