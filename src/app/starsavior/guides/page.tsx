import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllStarSaviorGuides, getStarSaviorDataset } from '@/di/container';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  buildBreadcrumbNode,
  buildPageMetadata,
  getIndexableStarSaviorGuides,
} from '@/application/seo.service';
import { WikiShell } from '@/components/WikiShell';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';
import { JsonLd } from '@/components/micro/JsonLd';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Star Savior Strategy Guides Directory — All Patch v2.4 Guides',
  description:
    'Complete directory of Star Savior English strategy guides: Promo Codes, Dress Lacy Release Prep, Cosmo Gate Bosses, Rescue Journey Walkthroughs, PvP Tier List, and Combat Mechanics.',
  path: '/starsavior/guides',
  ogImage: '/banners/starsavior/eyecatch/gameinfo_01.webp',
  ogImageAlt: 'Star Savior Strategy Guides Directory',
  type: 'website',
  keywords: [
    'Star Savior guides',
    'Star Savior walkthrough',
    'Star Savior promo codes',
    'Star Savior Rescue Journey',
  ],
});

export default async function StarSaviorGuidesIndexPage() {
  const dataset = await getStarSaviorDataset();
  const topUnits = dataset.characters.filter((c) => c.overallTier === 'SS');
  const indexableGuides = getIndexableStarSaviorGuides(getAllStarSaviorGuides());

  const categories = Array.from(new Set(indexableGuides.map((g) => g.category)));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        url: `${SITE_URL}/starsavior/guides`,
        name: 'Star Savior Complete Strategy Guides Directory',
        dateModified: SITE_LASTMOD_ISO,
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Star Savior Wiki', path: '/starsavior' },
        { name: 'All Guides', path: '/starsavior/guides' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <WikiShell
        game={dataset.game}
        topCharacters={topUnits}
        activeNav="portal"
        breadcrumbLabel="Strategy Guides"
      >
        <div className="space-y-5">
          <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-2.5">
            <div className="text-[12px] font-bold text-[#93c5fd]">
              {dataset.game.patchVersion} · {indexableGuides.length} Verified Guides
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white">
              Star Savior Complete Strategy Guides Directory
            </h1>
            <p className="text-[13.5px] text-[#dbe7f7] leading-relaxed">
              Every verified Star Savior strategy guide, active coupon code tracker, boss breakdown, Rescue Journey walkthrough, and combat mechanics reference organized by topic.
            </p>
          </section>

          {categories.map((cat) => {
            const list = indexableGuides.filter((g) => g.category === cat);
            return (
              <section key={cat} className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3">
                <AppMediaH2 id={`cat-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
                  {cat} ({list.length})
                </AppMediaH2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {list.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/starsavior/guides/${guide.slug}`}
                      prefetch={false}
                      className="rounded-lg border border-[#263450] bg-[#0f1626] hover:border-[#3b82f6] hover:bg-[#151e33] p-3 space-y-1 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[13.5px] font-extrabold text-[#93c5fd] leading-snug">
                          {guide.title}
                        </h3>
                        <span className="shrink-0 text-[11px] font-semibold text-[#8fa2bf]">
                          {guide.updatedAt}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#c8d4e6] line-clamp-2">{guide.lead}</p>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </WikiShell>
    </>
  );
}
