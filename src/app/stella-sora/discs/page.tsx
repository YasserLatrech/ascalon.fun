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
import { STELLA_SORA_DISCS, STELLA_SORA_GAME } from '@/di/container';
import type { StellaSoraElement } from '@/domain/stella-sora';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Stella Sora Best Loss Records (Discs) Tier List — Complete Guide',
  description:
    'Complete Stella Sora Loss Record / Disc tier list (SS, S, A): element pairings, main stats, acquisition sources & endgame Star Tower disc setups.',
  path: '/stella-sora/discs',
  ogImage: STELLA_SORA_GAME.bannerUrl,
  ogImageAlt: 'Stella Sora Best Loss Records Tier List',
  type: 'article',
  keywords: ['Stella Sora Loss Records', 'Stella Sora best discs', 'Stella Sora disc tier list'],
});

const TIER_BADGES: Record<'SS' | 'S' | 'A', string> = {
  SS: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
  S: 'bg-amber-400/20 text-amber-300 border-amber-400/40',
  A: 'bg-emerald-400/20 text-emerald-300 border-emerald-400/40',
};

const ELEMENT_COLORS: Record<StellaSoraElement, string> = {
  Light: 'text-amber-300',
  Fire: 'text-rose-300',
  Water: 'text-sky-300',
  Earth: 'text-yellow-300',
  Wind: 'text-emerald-300',
  Dark: 'text-purple-300',
};

export default function StellaSoraDiscsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Stella Sora Best Loss Records (Discs) Tier List',
        url: `${SITE_URL}/stella-sora/discs`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Stella Sora Wiki', path: '/stella-sora' },
        { name: 'Best Discs', path: '/stella-sora/discs' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <StellaSoraShell activeNav="discs" breadcrumbLabel="Best Discs">
        <div className="space-y-4">
          <GameHeaderBanner
            variant="subpage"
            aspect="video"
            bannerUrl={STELLA_SORA_GAME.bannerUrl}
            bannerAlt="Stella Sora Best Loss Records"
            title="Stella Sora Best Loss Records (Discs)"
            metaNote="Ranked Loss Record discs by element synergy, stats & Star Tower pickup value."
            objectPositionClass="object-center"
          />

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
              <h2 className="text-sm sm:text-base font-black text-white">Loss Record Tier List (SS – A)</h2>
              <Link prefetch={false} href="/stella-sora/tier-list" className="text-xs font-bold text-rose-300 hover:underline">
                View Trekker Builds →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#243049] text-[10px] font-black uppercase text-[#9fb3d1]">
                    <th className="py-2 pr-3">Tier</th>
                    <th className="py-2 pr-3">Loss Record</th>
                    <th className="py-2 pr-3">Element</th>
                    <th className="py-2 pr-3">Main Stats</th>
                    <th className="py-2 pr-3">Source</th>
                    <th className="py-2">Meta Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e293b]">
                  {STELLA_SORA_DISCS.map((disc) => (
                    <tr key={disc.slug} className="align-top">
                      <td className="py-2.5 pr-3">
                        <span
                          className={`inline-block rounded border px-1.5 py-0.5 text-[10px] font-black ${TIER_BADGES[disc.tier]}`}
                        >
                          {disc.tier}
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 font-black text-white whitespace-nowrap">{disc.name}</td>
                      <td className={`py-2.5 pr-3 font-bold whitespace-nowrap ${ELEMENT_COLORS[disc.element]}`}>
                        {disc.element}
                      </td>
                      <td className="py-2.5 pr-3 text-[#dbe7f7] whitespace-nowrap">{disc.mainStats}</td>
                      <td className="py-2.5 pr-3 text-[#9fb3d1] whitespace-nowrap">{disc.source}</td>
                      <td className="py-2.5 text-[#cbd5e1] leading-relaxed">{disc.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </StellaSoraShell>
    </>
  );
}
