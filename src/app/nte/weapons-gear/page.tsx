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
import { NTE_CHARACTERS, NTE_GAME, NTE_GEAR_SETS, NTE_WEAPONS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'NTE Best Weapons (Arc Discs) & Gear Sets — Ver 1.4 Build Guide',
  description:
    'Complete Neverness to Everness (NTE) Ver 1.4 Arc Disc weapon tier list (SS/S/A) and 4pc Gear Set recommendations with optimal main stats & substats.',
  path: '/nte/weapons-gear',
  ogImage: NTE_GAME.bannerUrl,
  ogImageAlt: 'NTE Weapons and Gear Sets Guide',
  type: 'article',
  keywords: ['NTE best weapons', 'NTE Arc Discs tier list', 'NTE gear sets', 'B-Side of the Moon'],
});

const TIER_BADGES: Record<'SS' | 'S' | 'A', string> = {
  SS: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
  S: 'bg-amber-400/20 text-amber-300 border-amber-400/40',
  A: 'bg-emerald-400/20 text-emerald-300 border-emerald-400/40',
};

export default function NteWeaponsGearPage() {
  const charMap = new Map(NTE_CHARACTERS.map((ch) => [ch.slug, ch]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'NTE Ver 1.4 Best Arc Discs & Gear Set Guide',
        url: `${SITE_URL}/nte/weapons-gear`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'NTE Wiki', path: '/nte' },
        { name: 'Weapons & Gear', path: '/nte/weapons-gear' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <NteShell activeNav="weapons-gear" breadcrumbLabel="Weapons & Gear">
        <div className="space-y-4">
          <GameHeaderBanner
            variant="subpage"
            aspect="video"
            bannerUrl={NTE_GAME.bannerUrl}
            bannerAlt="NTE Arc Discs and Gear Guide"
            title="NTE Arc Discs & Gear Sets Guide"
            metaNote="Meta weapon rankings (SS–A), signature disc pairings & Ver 1.4 endgame gear sets."
            objectPositionClass="object-center"
          />

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
              <h2 className="text-sm sm:text-base font-black text-white">Best Arc Disc Weapons (SS – A)</h2>
              <span className="text-xs font-semibold text-purple-300">{NTE_WEAPONS.length} Ranked Discs</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#243049] text-[10px] font-black uppercase text-[#9fb3d1]">
                    <th className="py-2 pr-3">Tier</th>
                    <th className="py-2 pr-3">Arc Disc</th>
                    <th className="py-2 pr-3">Type</th>
                    <th className="py-2 pr-3">Main Stats</th>
                    <th className="py-2 pr-3">Best Espers</th>
                    <th className="py-2">Summary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e293b]">
                  {NTE_WEAPONS.map((wp) => (
                    <tr key={wp.slug} className="align-top">
                      <td className="py-2.5 pr-3">
                        <span
                          className={`inline-block rounded border px-1.5 py-0.5 text-[10px] font-black ${TIER_BADGES[wp.tier]}`}
                        >
                          {wp.tier}
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 font-black text-white whitespace-nowrap">{wp.name}</td>
                      <td className="py-2.5 pr-3 font-bold text-purple-300 whitespace-nowrap">{wp.arcDisc}</td>
                      <td className="py-2.5 pr-3 text-[#dbe7f7] whitespace-nowrap">{wp.mainStats}</td>
                      <td className="py-2.5 pr-3">
                        <div className="flex flex-wrap gap-1.5">
                          {wp.bestUsers.map((slug) => {
                            const ch = charMap.get(slug);
                            if (!ch) return null;
                            return (
                              <Link
                                key={slug}
                                prefetch={false}
                                href={`/nte/characters/${ch.slug}`}
                                className="inline-flex items-center gap-1 rounded border border-[#243049] bg-[#0b111e] px-1.5 py-0.5 text-[10.5px] font-bold text-white hover:border-purple-400"
                              >
                                <img
                                  src={ch.portraitUrl}
                                  alt={ch.name}
                                  className="h-4 w-4 rounded-sm object-cover object-top"
                                />
                                {ch.name}
                              </Link>
                            );
                          })}
                        </div>
                      </td>
                      <td className="py-2.5 text-[#cbd5e1] leading-relaxed">{wp.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-3">
            <h2 className="text-sm sm:text-base font-black text-white">Recommended 4pc Gear Sets &amp; Stat Priority</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {NTE_GEAR_SETS.map((gear) => (
                <article
                  key={gear.id}
                  className="rounded-xl border border-[#243049] bg-[#0b111e] p-3.5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-black text-white">{gear.name}</h3>
                    <span className="text-[11px] font-bold text-purple-300">{gear.recommendedFor}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#dbe7f7]">{gear.bonus}</p>
                  <div className="space-y-1 border-t border-[#1e293b] pt-2 text-[11px] text-[#9fb3d1]">
                    <div>
                      <strong className="text-amber-300">Main Stats:</strong> {gear.mainStats}
                    </div>
                    <div>
                      <strong className="text-emerald-300">Substats:</strong> {gear.substats}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </NteShell>
    </>
  );
}
