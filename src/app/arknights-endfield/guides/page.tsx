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
import { WikiGuideListGrid } from '@/components/medium/WikiGuideListGrid';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';
import { ENDFIELD_CONTENT_GUIDES, ENDFIELD_GAME, ENDFIELD_GUIDE_ARTICLES } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Arknights: Endfield Endgame, Arts Reaction & Sanity Guides',
  description:
    'Complete Arknights: Endfield ver1.7 progression guide: Arts Reaction trigger rules, Weekly Boss & Challenge clears, Sanity stamina efficiency & Headhunting pity math.',
  path: '/arknights-endfield/guides',
  ogImage: ENDFIELD_GAME.bannerUrl,
  ogImageAlt: 'Arknights Endfield Endgame and Progression Guides',
  type: 'article',
  keywords: [
    'Arknights Endfield guide',
    'Endfield Arts Reaction chart',
    'Endfield pity math',
    'Endfield stamina sanity guide',
  ],
});

export default function EndfieldGuidesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Arknights: Endfield Endgame, Arts Reaction & Sanity Guides',
        url: `${SITE_URL}/arknights-endfield/guides`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Arknights: Endfield Wiki', path: '/arknights-endfield' },
        { name: 'Content Guides', path: '/arknights-endfield/guides' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <EndfieldShell activeNav="guides" breadcrumbLabel="Content Guides">
        <div className="space-y-4">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={ENDFIELD_GAME.bannerUrl}
            bannerAlt="Arknights: Endfield Endgame Guides"
            title="Endfield Endgame, Combat & Sanity Guides"
            objectPositionClass="object-[50%_22%]"
          />

          <section aria-labelledby="all-endfield-guides">
            <WikiGuideListGrid
              basePath="/arknights-endfield/guides"
              articles={ENDFIELD_GUIDE_ARTICLES}
              heading={`All Arknights: Endfield Guides (${ENDFIELD_GUIDE_ARTICLES.length})`}
              headingId="all-endfield-guides"
            />
          </section>

          <section className="space-y-3">
            <AppMediaH2 id="endfield-topic-guides">Key Progression &amp; Combat Guides</AppMediaH2>
            <div className="space-y-3">
              {ENDFIELD_CONTENT_GUIDES.map((guide) => (
                <section
                  key={guide.id}
                  id={guide.id}
                  className="rounded-none border border-[#232e47] bg-[#0e1422] p-3.5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                    <h3 className="text-sm font-black text-white">{guide.title}</h3>
                    <span className="text-[11px] font-bold text-yellow-300">{guide.category}</span>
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

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-black text-white">Need Talos-II Base Blueprints?</h2>
              <p className="text-xs text-[#cbd5e1]">
                Optimize AIC Factory power grids and automated material crafting alongside your operator builds.
              </p>
            </div>
            <Link
              prefetch={false}
              href="/arknights-endfield/aic-factory"
              className="rounded-lg bg-yellow-400 px-3 py-1.5 text-xs font-black text-slate-950 hover:bg-yellow-300"
            >
              Open AIC Factory Guide →
            </Link>
          </section>
        </div>
      </EndfieldShell>
    </>
  );
}
