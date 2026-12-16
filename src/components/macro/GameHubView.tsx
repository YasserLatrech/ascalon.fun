import React from 'react';
import Link from 'next/link';
import {
  AppMediaVisualItemStrip,
  AppMediaVisualMenuGrid,
  type AppMediaVisualItemCard,
  type AppMediaVisualMenuItem,
} from '@/components/medium/AppMediaVisualMenuGrid';
import {
  AppMediaGachaTable,
  AppMediaTocGrid,
  type AppMediaGachaBannerItem,
  type AppMediaTocItem,
} from '@/components/micro/AppMediaDataTable';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';
import { AdSlotBox } from '@/components/micro/AdSlotBox';
import { FaqAccordion, type FaqEntry } from '@/components/micro/FaqAccordion';
import { GalleryStrip, type GalleryItem } from '@/components/micro/GalleryStrip';
import { PortraitCard } from '@/components/micro/PortraitCard';
import { WikiGuideListGrid } from '@/components/medium/WikiGuideListGrid';
import type { WikiGuideArticle } from '@/domain/wiki-guide';

export interface HubCharacterCard {
  readonly slug: string;
  readonly name: string;
  readonly portraitUrl?: string;
  readonly href: string;
  readonly tier?: string;
}

export interface HubTeamPreview {
  readonly id: string;
  readonly name: string;
  readonly href: string;
  readonly members: ReadonlyArray<{
    readonly slug: string;
    readonly name: string;
    readonly portraitUrl?: string;
  }>;
}

export interface GameHubViewProps {
  readonly title: string;
  readonly updatedAt: string;
  readonly intro: string;
  readonly menuItems: ReadonlyArray<AppMediaVisualMenuItem>;
  readonly gachaSectionTitle?: string;
  readonly gachaBanners?: ReadonlyArray<AppMediaGachaBannerItem>;
  readonly gachaMoreHref?: string;
  readonly gachaMoreLabel?: string;
  readonly topCharactersTitle: string;
  readonly topCharactersHref: string;
  readonly topCharacters: ReadonlyArray<HubCharacterCard>;
  readonly allCharactersHref?: string;
  readonly allCharactersLabel?: string;
  readonly characterTierClass?: string;
  readonly itemStripTitle: string;
  readonly itemStripHref: string;
  readonly itemStrip: ReadonlyArray<AppMediaVisualItemCard>;
  readonly teamsTitle: string;
  readonly teamsHref: string;
  readonly teams: ReadonlyArray<HubTeamPreview>;
  readonly guidesTitle?: string;
  readonly guidesBasePath?: string;
  readonly guidesMoreHref?: string;
  readonly guidesMoreLabel?: string;
  readonly guideArticles?: ReadonlyArray<WikiGuideArticle>;
  readonly galleryTitle?: string;
  readonly galleryItems?: ReadonlyArray<GalleryItem>;
  readonly faqs: ReadonlyArray<FaqEntry>;
}

export function GameHubView({
  title,
  updatedAt,
  intro,
  menuItems,
  gachaSectionTitle,
  gachaBanners,
  gachaMoreHref,
  gachaMoreLabel,
  topCharactersTitle,
  topCharactersHref,
  topCharacters,
  allCharactersHref,
  allCharactersLabel,
  characterTierClass = 'text-amber-300',
  itemStripTitle,
  itemStripHref,
  itemStrip,
  teamsTitle,
  teamsHref,
  teams,
  guidesTitle,
  guidesBasePath,
  guidesMoreHref,
  guidesMoreLabel,
  guideArticles,
  galleryTitle,
  galleryItems,
  faqs,
}: GameHubViewProps) {
  const tocItems: AppMediaTocItem[] = [
    { label: 'Featured Guides', href: '#quick-menu' },
    ...(gachaBanners && gachaBanners.length > 0
      ? [{ label: 'Gacha & Banners', href: '#gacha' }]
      : []),
    { label: 'Top Characters', href: '#characters' },
    { label: 'Equipment & Gear', href: '#equipment' },
    { label: 'Best Teams', href: '#teams' },
    ...(guideArticles && guideArticles.length > 0
      ? [{ label: 'Strategy Guides', href: '#strategy-guides' }]
      : []),
    ...(faqs.length > 0 ? [{ label: 'FAQ', href: '#faq' }] : []),
  ];

  return (
    <div className="space-y-6">
      {/* AppMedia Article Header + Last Updated + Intro Paragraph + 3-Col Jump Table */}
      <header className="space-y-3">
        <div>
          <h1 className="text-[20px] sm:text-[21px] font-black leading-snug tracking-tight text-white">
            {title}
          </h1>
          <div className="mt-1 text-[11.5px] font-semibold text-[#9fb3d1]">
            Last Updated: {updatedAt}
          </div>
        </div>

        <p className="text-[13.5px] leading-[1.6] text-[#dbe7f7]">{intro}</p>

        <AppMediaTocGrid items={tocItems} />
      </header>

      <AdSlotBox variant="midbanner" />

      {/* Section 1: 3-Column AppMedia Graphic Quick Menu Table */}
      <section className="space-y-3">
        <AppMediaH2 id="quick-menu">Featured Guides &amp; Menu</AppMediaH2>
        <AppMediaVisualMenuGrid items={menuItems} />
      </section>

      {/* Section 2: Active Gacha Banners & Pull Recommendations Table */}
      {gachaBanners && gachaBanners.length > 0 && gachaSectionTitle && (
        <section className="space-y-3">
          <AppMediaH2 id="gacha">{gachaSectionTitle}</AppMediaH2>
          <AppMediaGachaTable
            banners={gachaBanners}
            moreHref={gachaMoreHref}
            moreLabel={gachaMoreLabel}
          />
        </section>
      )}

      {/* Mid-Hub Reserved Native Ad Space */}
      <AdSlotBox variant="native" />

      {/* Section 3: AppMedia 5-Column Square Character Roster Table */}
      <section className="space-y-3">
        <AppMediaH2 id="characters">{topCharactersTitle}</AppMediaH2>
        <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422]">
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5 p-3">
            {topCharacters.map((char, idx) => (
              <PortraitCard
                key={char.slug}
                name={char.name}
                imageUrl={char.portraitUrl}
                href={char.href}
                size="appmedia"
                tier={char.tier}
                tierClass={characterTierClass}
                eager={idx < 10}
              />
            ))}
          </div>
          <div className="border-t border-[#243049] bg-[#151e2e] px-3 py-2 text-center">
            <Link
              prefetch={false}
              href={allCharactersHref ?? topCharactersHref}
              className="text-[12.5px] font-extrabold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
            >
              {allCharactersLabel ?? 'View Complete Character Tier List →'}
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: AppMedia 5-Column Equipment Icon Table */}
      <AppMediaVisualItemStrip
        id="equipment"
        title={itemStripTitle}
        moreHref={itemStripHref}
        items={itemStrip}
      />

      {/* Section 5: Compact Bordered Best Party Formations Table */}
      <section className="space-y-3">
        <AppMediaH2 id="teams">{teamsTitle}</AppMediaH2>
        <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422]">
          <div className="divide-y divide-[#232e47]">
            {teams.map((team) => (
              <Link
                key={team.id}
                prefetch={false}
                href={team.href}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3 py-2.5 hover:bg-[#151e2e] transition-colors"
              >
                <span className="text-[13px] font-bold text-[#60a5fa] group-hover:text-[#93c5fd] group-hover:underline">
                  {team.name}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {team.members.map((m) => (
                    <img
                      key={m.slug}
                      src={m.portraitUrl}
                      alt={m.name}
                      title={m.name}
                      className="h-11 w-11 rounded-md border border-[#334155] bg-[#080b12] object-cover object-top"
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                </div>
              </Link>
            ))}
          </div>
          <div className="border-t border-[#243049] bg-[#151e2e] px-3 py-2 text-center">
            <Link
              prefetch={false}
              href={teamsHref}
              className="text-[12.5px] font-extrabold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
            >
              View All Party Formations →
            </Link>
          </div>
        </div>
      </section>

      {guideArticles && guideArticles.length > 0 && guidesBasePath && (
        <section className="space-y-3">
          <AppMediaH2 id="strategy-guides">{guidesTitle ?? 'Strategy & Progression Guides'}</AppMediaH2>
          <WikiGuideListGrid
            basePath={guidesBasePath}
            articles={guideArticles}
            moreHref={guidesMoreHref}
            moreLabel={guidesMoreLabel}
          />
        </section>
      )}

      {galleryItems && galleryItems.length > 0 && galleryTitle && (
        <GalleryStrip title={galleryTitle} items={galleryItems} />
      )}

      <FaqAccordion items={faqs} />
    </div>
  );
}
