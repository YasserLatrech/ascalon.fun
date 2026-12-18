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
import { WikiGuideListGrid } from '@/components/medium/WikiGuideListGrid';
import { NteShell } from '@/components/NteShell';
import { NTE_CONTENT_GUIDES, NTE_GACHA_BANNERS, NTE_GAME, NTE_GUIDE_ARTICLES } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'NTE Endgame, Gacha Banners & Progression Guides â€” Ver 1.4',
  description:
    'Complete Neverness to Everness (NTE) progression hub: Ver 1.4 Banner Pull Priority, Off-Orbit Dusk Ring Lv.65 clears, Esper Link reactions & Hethereau dailies.',
  path: '/nte/guides',
  ogImage: NTE_GAME.bannerUrl,
  ogImageAlt: 'NTE Endgame and Progression Guides',
  type: 'article',
  keywords: ['NTE guide', 'NTE Dusk Ring guide', 'NTE gacha banner priority', 'NTE Esper Link guide'],
});

export default function NteGuidesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'NTE Ver 1.4 Endgame, Banner Priority & Combat Guides',
        url: `${SITE_URL}/nte/guides`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'NTE Wiki', path: '/nte' },
        { name: 'Content Guides', path: '/nte/guides' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <NteShell activeNav="guides" breadcrumbLabel="Content Guides">
        <div className="space-y-4">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/nte-wiki-hero.webp"
            bannerAlt="NTE Endgame & Content Guides"
            title="NTE Ver 1.4 Endgame & Progression Guides"
            metaNote="Gacha banner pull verdicts, Off-Orbit Dusk Ring clears & Esper Link mastery."
            objectPositionClass="object-center"
          />

          <nav
            aria-label="Quick guide jump links"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#243049] bg-[#111726] p-2.5"
          >
            {NTE_CONTENT_GUIDES.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="rounded-md border border-[#26334d] bg-[#161f33] px-2.5 py-1 text-[11px] font-bold text-[#e2e8f0] hover:border-purple-400/70 hover:text-purple-300 transition-colors"
              >
                {g.category}
              </a>
            ))}
          </nav>

          <section aria-labelledby="all-nte-guides">
            <WikiGuideListGrid
              basePath="/nte/guides"
              articles={NTE_GUIDE_ARTICLES}
              heading={`All NTE Strategy Guides (${NTE_GUIDE_ARTICLES.length})`}
              headingId="all-nte-guides"
            />
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
              <h2 className="text-sm sm:text-base font-black text-white">Current Gacha Banner Pull Priority</h2>
              <Link prefetch={false} href="/nte/reroll" className="text-xs font-bold text-purple-300 hover:underline">
                View Reroll Priority â†’
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {NTE_GACHA_BANNERS.map((banner) => (
                <article
                  key={banner.title}
                  className="rounded-xl border border-[#243049] bg-[#0b111e] p-3.5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-black text-white">{banner.title}</h3>
                    <span className="text-[11px] font-bold text-amber-300">{banner.priority}</span>
                  </div>
                  <div className="text-xs font-semibold text-purple-300">
                    {banner.featured} Â· <span className="text-[#9fb3d1]">{banner.window}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#cbd5e1]">{banner.summary}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {NTE_CONTENT_GUIDES.map((guide) => (
              <section
                key={guide.id}
                id={guide.id}
                className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                  <h2 className="text-sm font-black text-white">{guide.title}</h2>
                  <span className="text-[11px] font-bold text-purple-300">{guide.category}</span>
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
        </div>
      </NteShell>
    </>
  );
}
