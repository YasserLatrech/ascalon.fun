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
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import {
  AZUR_PROMILIA_CONTENT_GUIDES,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_GUIDE_ARTICLES,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Azur Promilia Endgame, Homestead & Kibo Breeding Guides — V1.0',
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
            title="Azur Promilia Endgame, Homestead & Combat Guides"
            objectPositionClass="object-[48%_18%]"
          />

          <section aria-labelledby="all-ap-guides">
            <WikiGuideListGrid
              basePath="/azur-promilia/guides"
              articles={AZUR_PROMILIA_GUIDE_ARTICLES}
              heading={`All Azur Promilia Guides (${AZUR_PROMILIA_GUIDE_ARTICLES.length})`}
              headingId="all-ap-guides"
            />
          </section>

          <section className="space-y-3">
            <AppMediaH2 id="ap-topic-guides">Key Progression &amp; Event Guides</AppMediaH2>
            <div className="space-y-3">
              {AZUR_PROMILIA_CONTENT_GUIDES.map((guide) => (
                <section
                  key={guide.id}
                  id={guide.id}
                  className="rounded-none border border-[#232e47] bg-[#0e1422] p-3.5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                    <h3 className="text-sm font-black text-white">{guide.title}</h3>
                    <span className="text-[11px] font-bold text-emerald-300">{guide.category}</span>
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#dbe7f7]">{guide.summary}</p>
                  <ul className="space-y-1.5 text-[12.5px] text-[#cbd5e1]">
                    {guide.bullets.map((bullet) => (
                      <li key={bullet} className="rounded-none border border-[#1e293b] bg-[#0b111e] px-3 py-2">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>

          <section className="rounded-none border border-[#232e47] bg-[#0e1422] p-3.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-black text-white">Check No-50/50 Gacha Pity &amp; Selectors</h2>
              <p className="text-xs text-[#cbd5e1]">
                Review 90/80 pity thresholds and standard 5★ exchange priorities before investing launch pulls.
              </p>
            </div>
            <Link
              prefetch={false}
              href="/azur-promilia/gacha-kibo"
              className="rounded bg-emerald-400 px-3 py-1.5 text-xs font-black text-slate-950 hover:bg-emerald-300"
            >
              Open Gacha &amp; Pity Guide →
            </Link>
          </section>
        </div>
      </AzurPromiliaShell>
    </>
  );
}
