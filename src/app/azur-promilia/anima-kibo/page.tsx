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
import { AzurPromiliaShell } from '@/components/AzurPromiliaShell';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  AZUR_PROMILIA_ANIMAS,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_KIBO_GUIDE,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Best Anima Weapons & Kibo Tier Guide — V1.0',
  description:
    'Complete Azur Promilia Anima weapon tier list (SS, S, A) and Kibo companion breeding / combat role guide for Tushan Xiaoyu, Protagonist & 5-star launch units.',
  path: '/azur-promilia/anima-kibo',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia Anima Weapons and Kibo Guide',
  type: 'article',
  keywords: [
    'Azur Promilia best Anima',
    'Azur Promilia Kibo guide',
    'Azur Promilia Kibo breeding',
    'Azur Promilia Anima tier list',
  ],
});

const TIER_BADGES: Record<'SS' | 'S' | 'A', string> = {
  SS: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
  S: 'bg-emerald-400/20 text-emerald-300 border-emerald-400/40',
  A: 'bg-sky-400/20 text-sky-300 border-sky-400/40',
};

export default function AzurPromiliaAnimaKiboPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Azur Promilia Best Anima Weapons & Kibo Companion Guide',
        url: `${SITE_URL}/azur-promilia/anima-kibo`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Azur Promilia Wiki', path: '/azur-promilia' },
        { name: 'Anima & Kibo', path: '/azur-promilia/anima-kibo' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="anima-kibo" breadcrumbLabel="Anima & Kibo">
        <div className="space-y-4">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={AZUR_PROMILIA_GAME.bannerUrl}
            bannerAlt="Azur Promilia Anima and Kibo Guide"
            eyebrow="AppMedia Sync · V1.0"
            eyebrowClass="text-emerald-300"
            title="Best Anima Weapons &amp; Kibo Companion Guide"
            badge={`${AZUR_PROMILIA_ANIMAS.length} Ranked Animas`}
            badgeClass="bg-emerald-400 text-slate-950"
            metaNote="Role pairings, signature stats & Homestead Kibo priorities"
            objectPositionClass="object-[48%_18%]"
          />

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
              <h2 className="text-sm sm:text-base font-black text-white">Anima Weapon Tier List (SS – A)</h2>
              <Link prefetch={false} href="/azur-promilia/selectors" className="text-xs font-bold text-emerald-300 hover:underline">
                5★ Selector Guide →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[660px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#243049] text-[10px] font-black uppercase text-[#9fb3d1]">
                    <th className="py-2 pr-3">Tier</th>
                    <th className="py-2 pr-3">Anima Name</th>
                    <th className="py-2 pr-3">Role</th>
                    <th className="py-2 pr-3">Main Stats</th>
                    <th className="py-2 pr-3">Best Characters</th>
                    <th className="py-2">Summary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e293b]">
                  {AZUR_PROMILIA_ANIMAS.map((anima) => (
                    <tr key={anima.name} className="align-top">
                      <td className="py-2.5 pr-3">
                        <span
                          className={`inline-block rounded border px-1.5 py-0.5 text-[10px] font-black ${TIER_BADGES[anima.tier]}`}
                        >
                          {anima.tier}
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 font-black text-white whitespace-nowrap">{anima.name}</td>
                      <td className="py-2.5 pr-3 font-bold text-emerald-300 whitespace-nowrap">{anima.targetRole}</td>
                      <td className="py-2.5 pr-3 text-[#dbe7f7] whitespace-nowrap">{anima.mainStats}</td>
                      <td className="py-2.5 pr-3 text-[#9fb3d1] whitespace-nowrap">{anima.bestUsers}</td>
                      <td className="py-2.5 text-[#cbd5e1] leading-relaxed">{anima.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-3">
            <h2 className="text-sm sm:text-base font-black text-white">Kibo Companion &amp; Breeding Priorities</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {AZUR_PROMILIA_KIBO_GUIDE.map((kibo) => (
                <article
                  key={kibo.title}
                  className="rounded-xl border border-[#243049] bg-[#0b111e] p-3.5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-[11px] font-bold text-emerald-300">{kibo.category}</span>
                    <span className="text-[11px] font-bold text-amber-300">{kibo.element}</span>
                  </div>
                  <h3 className="text-sm font-black text-white">{kibo.title}</h3>
                  <div className="text-xs font-semibold text-sky-300">{kibo.highlight}</div>
                  <p className="text-xs leading-relaxed text-[#cbd5e1]">{kibo.note}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </AzurPromiliaShell>
    </>
  );
}
