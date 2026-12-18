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
import { ANANTA_GAME, ANANTA_PC_SPECS } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'ANANTA PC System Requirements & Platforms (Steam, PS5, Mobile)',
  description:
    'ANANTA minimum PC specs ahead of January 15, 2027 global release: Windows 10/11 64-bit, i5-9400F / Ryzen 7 3700X, GTX 1060 6GB, 16 GB RAM, 40 GB SSD, plus PS5 & mobile support.',
  path: '/ananta/pc-specs',
  ogImage: ANANTA_GAME.bannerUrl,
  ogImageAlt: 'ANANTA PC System Requirements',
  type: 'article',
  keywords: [
    'ANANTA system requirements',
    'ANANTA PC specs',
    'ANANTA Steam PS5 mobile',
    'ANANTA storage size',
  ],
});

export default function AnantaPcSpecsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'ANANTA Baseline PC System Requirements & Supported Platforms',
        url: `${SITE_URL}/ananta/pc-specs`,
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'ANANTA Wiki', path: '/ananta' },
        { name: 'PC Specs', path: '/ananta/pc-specs' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AnantaShell activeNav="pc-specs" breadcrumbLabel="PC Specs">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/ananta-wiki-hero.webp"
            bannerAlt="ANANTA PC Requirements"
            eyebrow="System Specs"
            eyebrowClass="text-sky-300"
            title="PC Requirements & Platforms"
            objectPositionClass="object-[55%_22%]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {ANANTA_PC_SPECS.map((row) => (
              <div
                key={row.label}
                className="rounded-xl border border-[#243049] bg-[#111726] p-3"
              >
                <div className="text-[10px] font-black uppercase text-sky-300">{row.label}</div>
                <div className="mt-1 text-xs sm:text-sm font-bold text-white">{row.spec}</div>
              </div>
            ))}
          </div>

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
              Storage, SSD Streaming &amp; Pre-Launch Readiness
            </h2>
            <p className="geo-summary text-xs sm:text-[13px] text-[#cbd5e1] leading-relaxed">
              ANANTA requires 40 GB of available solid-state storage alongside 16 GB of system
              memory and DirectX 12 graphics hardware (GTX 1060 6GB baseline or equivalent). Because
              traversal across Nova City and Chongxiao relies on continuous open-city asset
              streamingâ€”including swinging, wall-running, and rapid vehicle transitionsâ€”installing
              onto an NVMe or SATA SSD instead of a mechanical hard drive prevents texture pop-in
              and loading stutters during combat swaps.
            </p>
            <p className="text-xs sm:text-[13px] text-[#cbd5e1] leading-relaxed">
              On console and handheld devices, reserve extra free storage ahead of the January 15,
              2027 global launch day patch so cross-platform account linking between PC (Steam),
              PlayStation 5, iOS, and Android can download updates cleanly without interruption.
              Closing background overlays and keeping Windows 10/11 64-bit graphics drivers updated
              further helps stabilize frame pacing across crowded city districts and four-character
              combat encounters.
            </p>
          </section>
        </div>
      </AnantaShell>
    </>
  );
}
