import React from 'react';
import type { Metadata } from 'next';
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
import { StellaSoraShell } from '@/components/StellaSoraShell';
import {
  STELLA_SORA_CONTENT_GUIDES,
  STELLA_SORA_GAME,
  STELLA_SORA_GUIDE_ARTICLES,
  STELLA_SORA_STAR_TOWER_QUIZ,
  STELLA_SORA_TOWER_RESEARCH,
} from '@/di/container';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Stella Sora Star Tower Quiz Answers, Research & Content Guides',
  description:
    'Complete Stella Sora progression guide: verified Star Tower Quiz Q&A answers, Tower Research node unlock priority, Boss Rush & Emblem rerolling strategy.',
  path: '/stella-sora/guides',
  ogImage: STELLA_SORA_GAME.bannerUrl,
  ogImageAlt: 'Stella Sora Star Tower Quiz and Progression Guides',
  type: 'article',
  keywords: [
    'Stella Sora Star Tower quiz answers',
    'Stella Sora Tower Research priority',
    'Stella Sora emblem farming guide',
  ],
});

export default function StellaSoraGuidesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'Article',
        headline: 'Stella Sora Star Tower Quiz Answers, Tower Research & Content Guides',
        url: `${SITE_URL}/stella-sora/guides`,
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun', path: '/' },
        { name: 'Stella Sora Wiki', path: '/stella-sora' },
        { name: 'Star Tower & Guides', path: '/stella-sora/guides' },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <StellaSoraShell activeNav="guides" breadcrumbLabel="Star Tower & Guides">
        <div className="space-y-4">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl="/banners/games/stella-sora-wiki-hero.webp"
            bannerAlt="Stella Sora Star Tower Guides"
            title="Stella Sora Star Tower Quiz & Progression Guides"
            metaNote="Verified Star Tower quiz answer key, Tower Research tree priority & endgame farming."
            objectPositionClass="object-center"
          />

          <nav
            aria-label="Quick guide jump links"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#243049] bg-[#111726] p-2.5"
          >
            {STELLA_SORA_CONTENT_GUIDES.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="rounded-md border border-[#26334d] bg-[#161f33] px-2.5 py-1 text-[11px] font-bold text-[#e2e8f0] hover:border-rose-400/70 hover:text-rose-300 transition-colors"
              >
                {g.category}
              </a>
            ))}
          </nav>

          <section aria-labelledby="all-stella-sora-guides">
            <WikiGuideListGrid
              basePath="/stella-sora/guides"
              articles={STELLA_SORA_GUIDE_ARTICLES}
              heading={`All Stella Sora Strategy Guides (${STELLA_SORA_GUIDE_ARTICLES.length})`}
              headingId="all-stella-sora-guides"
            />
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-3">
            <h2 className="text-sm sm:text-base font-black text-white">Star Tower Research Unlock Priority</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {STELLA_SORA_TOWER_RESEARCH.map((node) => (
                <div key={node.name} className="rounded-xl border border-[#243049] bg-[#0b111e] p-3 space-y-1.5">
                  <div className="text-[11px] font-bold text-amber-300">{node.tier}</div>
                  <h3 className="text-xs font-black text-white">{node.name}</h3>
                  <p className="text-xs leading-relaxed text-[#cbd5e1]">{node.effect}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
              <h2 className="text-sm sm:text-base font-black text-white">Star Tower Quiz Answer Key</h2>
              <span className="text-xs font-semibold text-rose-300">{STELLA_SORA_STAR_TOWER_QUIZ.length} Verified Prompts</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#243049] text-[10px] font-black uppercase text-[#9fb3d1]">
                    <th className="py-2 pr-3">Topic</th>
                    <th className="py-2 pr-3">Quiz Prompt</th>
                    <th className="py-2">Correct Answer</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e293b]">
                  {STELLA_SORA_STAR_TOWER_QUIZ.map((row) => (
                    <tr key={row.question} className="align-top">
                      <td className="py-2.5 pr-3 font-bold text-rose-300 whitespace-nowrap">{row.topic}</td>
                      <td className="py-2.5 pr-3 text-[#dbe7f7]">{row.question}</td>
                      <td className="py-2.5 font-black text-emerald-300 whitespace-nowrap">{row.answer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {STELLA_SORA_CONTENT_GUIDES.map((guide) => (
              <section
                key={guide.id}
                id={guide.id}
                className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-2.5"
              >
                <div className="border-b border-[#1e293b] pb-2">
                  <div className="text-[11px] font-bold text-rose-300">{guide.category}</div>
                  <h2 className="text-sm font-black text-white">{guide.title}</h2>
                </div>
                <p className="text-xs leading-relaxed text-[#dbe7f7]">{guide.summary}</p>
                <ul className="space-y-1.5 text-xs text-[#cbd5e1]">
                  {guide.bullets.map((bullet) => (
                    <li key={bullet} className="rounded-lg border border-[#1e293b] bg-[#0b111e] px-2.5 py-2">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </StellaSoraShell>
    </>
  );
}
