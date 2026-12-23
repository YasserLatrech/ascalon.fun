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
import { SilverPalaceShell } from '@/components/SilverPalaceShell';
import { SILVER_PALACE_CONTENT_GUIDES, SILVER_PALACE_GAME, SILVER_PALACE_GUIDE_ARTICLES } from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Silver Palace Day-1 Progression, Reroll & Motive Guides',
  description:
    'Complete Silver Palace launch guide: Day-1 Reputation Rank & Phase Plan roadmap, 35–60 min reroll walkthrough, Motive weapon priority & Reactor Resonance.',
  path: '/silver-palace/guides',
  ogImage: SILVER_PALACE_GAME.bannerUrl,
  ogImageAlt: 'Silver Palace Launch Strategy Guides',
  type: 'article',
  keywords: [
    'Silver Palace beginner guide',
    'Silver Palace reroll guide',
    'Silver Palace Reputation Rank',
    'Silver Palace Motives guide',
  ],
});

export default function SilverPalaceGuidesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Silver Palace Day-1 Progression, Reroll & Motive Guides',
        url: `${SITE_URL}/silver-palace/guides`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Silver Palace Wiki', path: '/silver-palace' },
        { name: 'Content Guides', path: '/silver-palace/guides' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SilverPalaceShell activeNav="guides" breadcrumbLabel="Content Guides">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/silver-palace-wiki-hero.webp"
            bannerAlt="Silver Palace Content Guides"
            eyebrow="Launch Guides"
            eyebrowClass="text-amber-300"
            title="Silver Palace Launch &amp; Progression Guides"
            badge={`${SILVER_PALACE_CONTENT_GUIDES.length} Guides`}
            badgeClass="bg-amber-400 text-slate-950"
            metaNote="Reputation Rank, Act 1 Scene 2 reroll timing, Motives & Reactor combos."
            objectPositionClass="object-[50%_20%]"
          />

          <nav
            aria-label="Quick guide jump links"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#243049] bg-[#111726] p-2.5"
          >
            {SILVER_PALACE_CONTENT_GUIDES.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="rounded-md border border-[#26334d] bg-[#161f33] px-2.5 py-1 text-[11px] font-bold text-[#e2e8f0] hover:border-amber-400/70 hover:text-amber-300 transition-colors"
              >
                {g.category}
              </a>
            ))}
          </nav>

          <section aria-labelledby="all-guides">
            <WikiGuideListGrid
              basePath="/silver-palace/guides"
              articles={SILVER_PALACE_GUIDE_ARTICLES}
              heading={`All Silver Palace Guides (${SILVER_PALACE_GUIDE_ARTICLES.length})`}
              headingId="all-guides"
            />
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SILVER_PALACE_CONTENT_GUIDES.map((guide) => (
              <section
                key={guide.id}
                id={guide.id}
                className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                  <h2 className="text-sm font-black text-white">{guide.title}</h2>
                  <span className="text-[11px] font-bold text-amber-300">{guide.category}</span>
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
              <h2 className="text-sm font-black text-white">Claim All 6 Launch Codes First</h2>
              <p className="text-xs text-[#cbd5e1]">
                Redeem all 6 active launch gift codes (JPOOH, SP777, SP888, SP1214, SILVERGIFT, SILVERPALACESPB) before pulling on Cinderella’s Repertoire banner.
              </p>
            </div>
            <Link
              prefetch={false}
              href="/silver-palace/codes"
              style={{ color: '#020617' }}
              className="rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-black hover:bg-amber-300"
            >
              Open Redeem Codes →
            </Link>
          </section>
        </div>
      </SilverPalaceShell>
    </>
  );
}
