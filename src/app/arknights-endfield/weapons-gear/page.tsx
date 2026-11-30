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
import { EndfieldShell } from '@/components/EndfieldShell';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import { ENDFIELD_GAME, ENDFIELD_GEAR_SETS, ENDFIELD_WEAPONS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Arknights: Endfield Best Weapons & Talos-II Gear Sets — ver1.7 Guide',
  description:
    'Complete Arknights: Endfield weapon tier list (SS, S, A) and forged Talos-II 3pc/4pc gear set bonuses with priority substats.',
  path: '/arknights-endfield/weapons-gear',
  ogImage: ENDFIELD_GAME.bannerUrl,
  ogImageAlt: 'Arknights Endfield Weapons and Gear Sets',
  type: 'article',
  keywords: [
    'Arknights Endfield best weapons',
    'Endfield weapon tier list',
    'Endfield gear sets',
    'Talos-II forged equipment',
  ],
});

const TIER_BADGES: Record<'SS' | 'S' | 'A', string> = {
  SS: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
  S: 'bg-yellow-400/20 text-yellow-300 border-yellow-400/40',
  A: 'bg-emerald-400/20 text-emerald-300 border-emerald-400/40',
};

export default function EndfieldWeaponsGearPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Arknights: Endfield Best Weapons & Forged Gear Sets (ver1.7)',
        url: `${SITE_URL}/arknights-endfield/weapons-gear`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Arknights: Endfield Wiki', path: '/arknights-endfield' },
        { name: 'Weapons & Gear', path: '/arknights-endfield/weapons-gear' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="weapons-gear" breadcrumbLabel="Weapons & Gear">
        <div className="space-y-4">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={ENDFIELD_GAME.bannerUrl}
            bannerAlt="Arknights: Endfield Weapons and Gear Guide"
            eyebrow="AppMedia Sync · ver1.7"
            eyebrowClass="text-yellow-300"
            title="Best Weapons &amp; Talos-II Gear Sets"
            badge={`${ENDFIELD_WEAPONS.length} Ranked Weapons`}
            badgeClass="bg-yellow-400 text-slate-950"
            metaNote="Signature arms, Craftable alternatives & endgame forged sets"
            objectPositionClass="object-[50%_22%]"
          />

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
              <h2 className="text-sm sm:text-base font-black text-white">Weapon Priority Ranking (SS – A)</h2>
              <Link prefetch={false} href="/arknights-endfield/tier-list" className="text-xs font-bold text-yellow-300 hover:underline">
                Operator Builds →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[660px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#243049] text-[10px] font-black uppercase text-[#9fb3d1]">
                    <th className="py-2 pr-3">Tier</th>
                    <th className="py-2 pr-3">Weapon Name</th>
                    <th className="py-2 pr-3">Class</th>
                    <th className="py-2 pr-3">Signature / Best Users</th>
                    <th className="py-2">Summary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e293b]">
                  {ENDFIELD_WEAPONS.map((wp) => (
                    <tr key={wp.name} className="align-top">
                      <td className="py-2.5 pr-3">
                        <span
                          className={`inline-block rounded border px-1.5 py-0.5 text-[10px] font-black ${TIER_BADGES[wp.tier]}`}
                        >
                          {wp.tier}
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 font-black text-white whitespace-nowrap">{wp.name}</td>
                      <td className="py-2.5 pr-3 font-bold text-yellow-300 whitespace-nowrap">{wp.weaponType}</td>
                      <td className="py-2.5 pr-3 text-[#dbe7f7] whitespace-nowrap">{wp.signatureFor}</td>
                      <td className="py-2.5 text-[#cbd5e1] leading-relaxed">{wp.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-3">
            <h2 className="text-sm sm:text-base font-black text-white">Endgame Forged Gear Sets (AIC Blueprints)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ENDFIELD_GEAR_SETS.map((gear) => (
                <article
                  key={gear.id}
                  className="rounded-xl border border-[#243049] bg-[#0b111e] p-3.5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-black text-white">{gear.name}</h3>
                    <span className="text-[11px] font-bold text-yellow-300">{gear.pieces}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#dbe7f7]">{gear.focus}</p>
                  <div className="space-y-1 border-t border-[#1e293b] pt-2 text-[11px] text-[#9fb3d1]">
                    <div>
                      <strong className="text-amber-300">Best Operators:</strong> {gear.bestUsers}
                    </div>
                    <div>
                      <strong className="text-emerald-300">Priority Stats:</strong> {gear.priorityStats}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </EndfieldShell>
    </>
  );
}
