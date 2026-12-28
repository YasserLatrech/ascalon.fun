import React from 'react';
import type { Metadata } from 'next';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
} from '@/application/seo.service';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import { AnantaShell } from '@/components/AnantaShell';
import { ANANTA_GAME, ANANTA_LAUNCH_TIMES, ANANTA_PC_SPECS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'ANANTA PC Specs, Launch Time (UTC/EST/PST) & Controller Support',
  description:
    'ANANTA minimum & recommended PC specs (GTX 1060 / RTX 3080, 16–32 GB RAM, 40–100 GB SSD, DX11), exact Jan 15, 2027 02:00 UTC launch time, controller & cross-save guide.',
  path: '/ananta/pc-specs',
  ogImage: ANANTA_GAME.bannerUrl,
  ogImageAlt: 'ANANTA PC System Requirements & Launch Time',
  type: 'article',
  keywords: [
    'ANANTA system requirements',
    'ANANTA recommended PC specs',
    'ANANTA release time UTC EST PST',
    'ANANTA controller support Steam',
    'ANANTA cross save',
  ],
});

const PC_SPECS_FAQS = [
  {
    q: 'What time does ANANTA release globally?',
    a: 'Global launch targets January 15, 2027 at 02:00 UTC, which corresponds to January 14 at 9:00 PM EST, January 14 at 6:00 PM PST, January 15 at 3:00 AM CET, and January 15 at 11:00 AM JST.',
  },
  {
    q: 'How much storage space does ANANTA need on PC?',
    a: 'Minimum requirements list ~40 GB of free space, while recommended specs list ~100 GB on an SSD to handle high-speed urban traversal and future updates smoothly.',
  },
  {
    q: 'Does ANANTA support Xbox and PlayStation controllers on Steam?',
    a: 'Steam lists Partial Controller Support, with Xbox controllers as well as DualShock and DualSense pads supported (USB connection noted for PlayStation controllers).',
  },
  {
    q: 'Does ANANTA have cross-play and cross-save?',
    a: 'Yes, cross-platform multiplayer and NetEase account progression connect PC (Steam and NetEase Launcher), PlayStation 5, iOS, and Android.',
  },
] as const;

export default function AnantaPcSpecsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'ANANTA PC Specs (Minimum & Recommended), Launch Time & Controller Support',
        url: `${SITE_URL}/ananta/pc-specs`,
        dateModified: SITE_LASTMOD_ISO,
      },
      {
        '@type': 'FAQPage',
        mainEntity: PC_SPECS_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'ANANTA Wiki', path: '/ananta' },
        { name: 'PC Specs & Launch Time', path: '/ananta/pc-specs' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AnantaShell activeNav="pc-specs" breadcrumbLabel="PC Specs & Launch Time">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/ananta-wiki-hero.webp"
            bannerAlt="ANANTA PC Requirements and Global Launch Time"
            title="PC Requirements, Launch Time &amp; Platforms"
            objectPositionClass="object-[55%_22%]"
          />

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 sm:p-4 space-y-2.5">
            <h2 className="text-sm font-black text-white">
              Minimum vs. Recommended PC Specs
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full table-fixed border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#243049] text-[10px] font-black uppercase tracking-wide text-sky-300">
                    <th className="w-[26%] py-2 pr-2">Component</th>
                    <th className="w-[37%] py-2 pr-2">Minimum</th>
                    <th className="w-[37%] py-2">Recommended</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e293b]">
                  {ANANTA_PC_SPECS.map((row) => (
                    <tr key={row.label} className="align-top">
                      <th className="py-2 pr-2 font-bold text-[#9fb3d1] break-words">
                        {row.label}
                      </th>
                      <td className="py-2 pr-2 text-[#dbe7f7] break-words">
                        {row.spec}
                      </td>
                      <td className="py-2 font-semibold text-white break-words">
                        {row.recommended ?? row.spec}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 sm:p-4 space-y-2.5">
            <h2 className="text-sm font-black text-white">
              Global Launch Time by Timezone (Jan 15, 2027 · 02:00 UTC)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full table-fixed border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#243049] text-[10px] font-black uppercase tracking-wide text-sky-300">
                    <th className="w-[45%] py-2 pr-2">Region / Timezone</th>
                    <th className="w-[55%] py-2">Launch Date &amp; Local Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e293b]">
                  {ANANTA_LAUNCH_TIMES.map((entry) => (
                    <tr key={entry.region}>
                      <th className="py-2 pr-2 font-bold text-[#9fb3d1] break-words">
                        {entry.region}
                      </th>
                      <td className="py-2 font-semibold text-white break-words">
                        {entry.localTime}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3 space-y-2">
            <h2 className="text-xs font-black uppercase tracking-wide text-[#9fb3d1]">
              Supported Platforms
            </h2>
            <div className="flex flex-wrap gap-2">
              {ANANTA_GAME.platforms.map((plat) => (
                <span
                  key={plat}
                  className="rounded-lg border border-[#222d44] bg-[#0b111e] px-3 py-1.5 text-xs font-bold text-white"
                >
                  {plat}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2">
            <h2 className="text-sm font-black text-white">
              Controller Support, Cross-Save &amp; SSD Readiness
            </h2>
            <p className="geo-summary text-xs sm:text-[13px] text-[#cbd5e1] leading-relaxed">
              ANANTA uses DirectX 11 at minimum settings (~40 GB free space, 16 GB RAM, GTX 1060
              6GB) and recommends an RTX 3080, 32 GB RAM, and ~100 GB of SSD storage for high-speed
              traversal across Nova City and Chongxiao with NVIDIA DLSS support planned.
            </p>
            <p className="text-xs sm:text-[13px] text-[#cbd5e1] leading-relaxed">
              On Steam, ANANTA lists Partial Controller Support covering Xbox controllers as well
              as DualShock and DualSense pads (USB connection noted). Cross-platform multiplayer and
              account progression link through your NetEase account across PC, PlayStation 5, iOS,
              and Android—verify account linking in-game on launch day before starting story chapters.
            </p>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
            <h2 className="text-sm font-black text-white">
              Launch Specs &amp; Platform FAQ
            </h2>
            <div className="space-y-2">
              {PC_SPECS_FAQS.map((item) => (
                <div
                  key={item.q}
                  className="rounded-lg border border-[#1e293b] bg-[#0b111e] p-3 space-y-1"
                >
                  <h3 className="text-xs font-bold text-white">{item.q}</h3>
                  <p className="text-xs text-[#cbd5e1] leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </AnantaShell>
    </>
  );
}
