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
import { WikiGuideListGrid } from '@/components/medium/WikiGuideListGrid';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  AZUR_PROMILIA_CONTENT_GUIDES,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_GUIDE_ARTICLES,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Endgame, Homestead & Kibo Breeding Guides â€” V1.0',
  description:
    'Complete Azur Promilia V1.0 progression guide: Star Break / Resonance reactions, Homestead Kibo Shiny breeding & Boss / Tower clears.',
  path: '/azur-promilia/guides',
  ogImage: AZUR_PROMILIA_GAME.bannerUrl,
  ogImageAlt: 'Azur Promilia Endgame and Homestead Guides',
  type: 'article',
  keywords: [
    'Azur Promilia guide',
    'Azur Promilia Homestead guide',
    'Azur Promilia Star Break resonance',
    'Azur Promilia endgame progression',
  ],
});

export default function AzurPromiliaGuidesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Azur Promilia V1.0 Endgame, Homestead & Combat Guides',
        url: `${SITE_URL}/azur-promilia/guides`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Azur Promilia Wiki', path: '/azur-promilia' },
        { name: 'Content Guides', path: '/azur-promilia/guides' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AzurPromiliaShell activeNav="guides" breadcrumbLabel="Content Guides">
        <div className="space-y-4">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/azur-promilia-wiki-hero.webp"
            bannerAlt="Azur Promilia Endgame and Content Guides"
            eyebrow="V1.0"
            eyebrowClass="text-emerald-300"
            title="Azur Promilia Endgame, Homestead &amp; Combat Guides"
            badge={`${AZUR_PROMILIA_CONTENT_GUIDES.length} Core Guides`}
            badgeClass="bg-emerald-400 text-slate-950"
            metaNote="Elemental Break chains, Homestead Kibo & daily stamina"
            objectPositionClass="object-[48%_18%]"
          />

          <nav
            aria-label="Quick guide jump links"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#243049] bg-[#111726] p-2.5"
          >
            {AZUR_PROMILIA_CONTENT_GUIDES.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="rounded-md border border-[#26334d] bg-[#161f33] px-2.5 py-1 text-[11px] font-bold text-[#e2e8f0] hover:border-emerald-400/70 hover:text-emerald-300 transition-colors"
              >
                {g.category}
              </a>
            ))}
          </nav>

          <section aria-labelledby="all-ap-guides">
            <WikiGuideListGrid
              basePath="/azur-promilia/guides"
              articles={AZUR_PROMILIA_GUIDE_ARTICLES}
              heading={`All Azur Promilia Guides (${AZUR_PROMILIA_GUIDE_ARTICLES.length})`}
              headingId="all-ap-guides"
            />
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {AZUR_PROMILIA_CONTENT_GUIDES.map((guide) => (
              <section
                key={guide.id}
                id={guide.id}
                className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-2.5"
              >
                <div className="border-b border-[#1e293b] pb-2">
                  <div className="text-[11px] font-bold text-emerald-300">{guide.category}</div>
                  <h2 className="text-sm font-black text-white">{guide.title}</h2>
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
              <h2 className="text-sm font-black text-white">Check No-50/50 Gacha Pity &amp; Selectors</h2>
              <p className="text-xs text-[#cbd5e1]">
                Review 90/80 pity thresholds and standard 5â˜… exchange priorities before investing launch pulls.
              </p>
            </div>
            <Link
              prefetch={false}
              href="/azur-promilia/gacha-kibo"
              className="rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-black text-slate-950 hover:bg-emerald-300"
            >
              Open Gacha &amp; Pity Guide â†’
            </Link>
          </section>
        </div>
      </AzurPromiliaShell>
    </>
  );
}
