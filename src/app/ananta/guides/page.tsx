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
import { AnantaShell } from '@/components/AnantaShell';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import { ANANTA_CONTENT_GUIDES, ANANTA_GAME } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'ANANTA Launch Prep, Dual Cities & No-Gacha Guides (Jan 15)',
  description:
    'Complete ANANTA (Project Mugen) strategy guides: Jan 15 global launch prep, Nova City & Chongxiao district exploration, no-gacha character unlocks & traversal.',
  path: '/ananta/guides',
  ogImage: ANANTA_GAME.bannerUrl,
  ogImageAlt: 'ANANTA Launch Strategy Guides',
  type: 'article',
  keywords: [
    'ANANTA guide',
    'ANANTA Nova City Chongxiao',
    'ANANTA no gacha progression',
    'ANANTA launch prep',
  ],
});

export default function AnantaGuidesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'ANANTA Launch Prep, Exploration & Combat Guides',
        url: `${SITE_URL}/ananta/guides`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'ANANTA Wiki', path: '/ananta' },
        { name: 'Content Guides', path: '/ananta/guides' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AnantaShell activeNav="guides" breadcrumbLabel="Content Guides">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/ananta-wiki-hero.webp"
            bannerAlt="ANANTA Launch Guides"
            eyebrow="Jan 15 Launch"
            eyebrowClass="text-sky-300"
            title="ANANTA Launch &amp; Exploration Guides"
            badge={`${ANANTA_CONTENT_GUIDES.length} Guides`}
            badgeClass="bg-sky-400 text-slate-950"
            metaNote="Pre-registration checklist, dual-city hubs & stamina-free combat."
            objectPositionClass="object-[55%_22%]"
          />

          <nav
            aria-label="Quick guide jump links"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#243049] bg-[#111726] p-2.5"
          >
            {ANANTA_CONTENT_GUIDES.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="rounded-md border border-[#26334d] bg-[#161f33] px-2.5 py-1 text-[11px] font-bold text-[#e2e8f0] hover:border-sky-400/70 hover:text-sky-300 transition-colors"
              >
                {g.category}
              </a>
            ))}
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ANANTA_CONTENT_GUIDES.map((guide) => (
              <section
                key={guide.id}
                id={guide.id}
                className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                  <h2 className="text-sm font-black text-white">{guide.title}</h2>
                  <span className="text-[11px] font-bold text-sky-300">{guide.category}</span>
                </div>
                <p className="text-xs leading-relaxed text-[#dbe7f7]">{guide.summary}</p>
                <ul className="space-y-1.5 text-xs text-[#cbd5e1]">
                  {guide.bullets.map((bullet) => (
                    <li key={bullet} className="rounded-lg border border-[#1e293b] bg-[#0b111e] px-3 py-2">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-black text-white">Verify PC &amp; SSD Readiness</h2>
              <p className="text-xs text-[#cbd5e1]">
                Confirm GTX 1060 6GB baseline specs and 40 GB SSD space before Jan 15 global pre-download.
              </p>
            </div>
            <Link
              prefetch={false}
              href="/ananta/pc-specs"
              style={{ color: '#020617' }}
              className="rounded-lg bg-sky-400 px-3 py-1.5 text-xs font-black hover:bg-sky-300"
            >
              Open PC Specs â†’
            </Link>
          </section>
        </div>
      </AnantaShell>
    </>
  );
}
