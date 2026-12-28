import React from 'react';
import Link from 'next/link';
import { AscalonMark } from '@/components/micro/AscalonMark';
import { AdSlotBox } from '@/components/micro/AdSlotBox';
import { AdsterraSlot } from '@/components/micro/AnalyticsAndAds';
import { RightSidebarArticleTabs } from '@/components/micro/RightSidebarArticleTabs';
import { HomeHeader } from '@/components/medium/home/HomeHeader';
import {
  ALL_LIVE_WIKI_ICONS,
  WIKI_SIDEBAR_METADATA,
} from '@/components/medium/wikiSidebarData';

export interface WikiShellNavItem {
  readonly key: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly href: string;
}

export interface GameWikiShellProps {
  readonly gameSlug: string;
  readonly gameTitle: string;
  readonly hubHref: string;
  readonly iconUrl: string;
  readonly sidebarTitle: string;
  readonly accentHex: string;
  readonly activePillClass: string;
  readonly activeTextHex?: string;
  readonly activeNav: string;
  readonly breadcrumbLabel?: string;
  readonly navItems: ReadonlyArray<WikiShellNavItem>;
  readonly guidesHref?: string;
  readonly guidesLabel?: string;
  readonly footerNote: string;
  readonly children: React.ReactNode;
}

export function GameWikiShell({
  gameSlug,
  gameTitle,
  hubHref,
  iconUrl,
  sidebarTitle,
  accentHex,
  activePillClass,
  activeTextHex = '#020617',
  activeNav,
  breadcrumbLabel,
  navItems,
  guidesHref,
  guidesLabel,
  footerNote,
  children,
}: GameWikiShellProps) {
  const tabItems = navItems.filter((item) => item.key !== 'home');
  const meta = WIKI_SIDEBAR_METADATA[gameSlug] ?? WIKI_SIDEBAR_METADATA['arknights-endfield'];
  const isHub = activeNav === 'hub';

  return (
    <div className="min-h-screen flex flex-col bg-[#080b12] text-[#e2e8f0]">
      {/* Shared AppMedia 2-Row Portal Header (No Duplicate Game Links) */}
      <HomeHeader isPortalHome={false} activeRoute={hubHref} />

      {/* AppMedia Content Frame Header: Clean Sharp Hero on Hub OR Compact Bar on Sub-Articles + Full-Width Equal Tab Bar */}
      <div className="mx-auto w-full max-w-[1150px] px-2 sm:px-0">
        {isHub ? (
          <div className="relative aspect-[1150/307] w-full overflow-hidden rounded-none border-x border-[#232e47] bg-[#0b101b]">
            <img
              src={meta.bannerUrl}
              alt={gameTitle}
              className={`block h-full w-full object-cover ${meta.bannerObjectPosition ?? 'object-center'}`}
              loading="eager"
              decoding="sync"
            />
          </div>
        ) : (
          <div className="flex min-h-[56px] items-center gap-3 rounded-none border-x border-b border-[#232e47] bg-[#101624] px-3.5 py-2">
            <Link prefetch={false} href={hubHref} className="flex min-w-0 items-center gap-3 group">
              <img
                src={iconUrl}
                alt={gameTitle}
                className="h-10 w-10 shrink-0 rounded-lg border border-[#334155] object-cover"
              />
              <span className="truncate text-[16px] font-black tracking-tight text-white group-hover:text-[#38bdf8] transition-colors">
                {gameTitle}
              </span>
            </Link>
          </div>
        )}

        {/* Attached Edge-to-Edge Full-Width Horizontal Tab Navigation Bar */}
        <nav
          aria-label={`${gameTitle} Navigation Tabs`}
          className="rounded-none border border-[#232e47] border-t-0 bg-[#101624]"
        >
          <div className="no-scrollbar flex min-h-[44px] items-stretch overflow-x-auto divide-x divide-[#232e47]">
            {tabItems.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <Link
                  key={item.key}
                  prefetch={false}
                  href={item.href}
                  style={isActive ? { color: activeTextHex } : undefined}
                  className={`flex flex-1 min-w-0 sm:min-w-[82px] items-center justify-center whitespace-nowrap rounded-none px-1.5 sm:px-2.5 py-2 text-[11px] sm:text-[12px] font-bold transition-colors ${
                    isActive
                      ? `${activePillClass} font-black`
                      : 'text-[#e2e8f0] hover:bg-[#151e2e] hover:text-[#38bdf8]'
                  }`}
                >
                  <span className="sm:hidden">{item.shortLabel}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* AppMedia Top Leaderboard Reserved Ad Zone */}
        <div className="pt-3 pb-1">
          <AdSlotBox variant="leaderboard" />
        </div>

        {/* AppMedia Breadcrumb Row */}
        <nav
          aria-label="Breadcrumb"
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto whitespace-nowrap py-2 text-[12px] text-[#9fb3d1]"
        >
          <Link prefetch={false} href="/" className="shrink-0 font-bold text-[#60a5fa] hover:underline">
            Ascalon.fun
          </Link>
          <span className="shrink-0 text-[#475569]">›</span>
          {breadcrumbLabel ? (
            <>
              <Link prefetch={false} href={hubHref} className="shrink-0 font-bold text-[#60a5fa] hover:underline">
                {gameTitle}
              </Link>
              <span className="shrink-0 text-[#475569]">›</span>
              <span className="truncate font-semibold text-[#e2e8f0]">{breadcrumbLabel}</span>
            </>
          ) : (
            <span className="truncate font-semibold text-[#e2e8f0]">{gameTitle}</span>
          )}
        </nav>
      </div>

      {/* AppMedia 3-Column Layout: 245px Left Menu + Center Article + 300px Right Sidebar */}
      <div className="mx-auto w-full max-w-[1150px] flex-1 px-2 sm:px-0 pb-8 grid grid-cols-1 lg:grid-cols-[225px_minmax(0,1fr)] xl:grid-cols-[245px_minmax(0,1fr)_300px] gap-4 items-start">
        {/* Column 1: Single Continuous Categorized AppMedia Left Menu */}
        <aside className="order-2 lg:order-1 min-w-0">
          <nav
            aria-label={`${gameTitle} Side Menu`}
            className="overflow-hidden rounded-none border border-[#232e47] bg-[#101624]"
          >
            <div
              style={{ borderLeft: `5px solid ${accentHex}` }}
              className="border-b border-[#232e47] bg-[#101624] px-3 py-2.5 text-[13px] font-black text-white"
            >
              {sidebarTitle}
            </div>

            <div>
              {tabItems.map((item) => {
                const isActive = activeNav === item.key;
                return (
                  <Link
                    key={item.href}
                    prefetch={false}
                    href={item.href}
                    style={
                      isActive
                        ? { color: accentHex, borderLeft: `3px solid ${accentHex}` }
                        : undefined
                    }
                    className={`flex min-h-[34px] items-center border-b border-[#1c263b] px-3 py-1.5 text-[12.5px] font-bold transition-colors ${
                      isActive
                        ? 'bg-[#151e2e] font-extrabold'
                        : 'text-[#60a5fa] hover:bg-[#151e2e]/70 hover:text-[#93c5fd]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="border-b border-[#232e47] bg-[#161f33] px-3 py-1.5 text-[11.5px] font-extrabold text-[#cbd5e1]">
              Top Characters
            </div>
            <div>
              {meta.featuredCharacters.map((char) => (
                <Link
                  key={char.href}
                  prefetch={false}
                  href={char.href}
                  className="group flex items-center gap-2.5 border-b border-[#1c263b] px-3 py-1.5 hover:bg-[#151e2e] transition-colors"
                >
                  <img
                    src={char.portraitUrl}
                    alt={char.name}
                    className="h-8 w-8 shrink-0 rounded-[3px] border border-[#334155] bg-[#080b12] object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="truncate text-[12px] font-bold text-[#60a5fa] group-hover:text-[#93c5fd] group-hover:underline">
                    {char.name}
                  </span>
                </Link>
              ))}
            </div>

            <div className="border-b border-[#232e47] bg-[#161f33] px-3 py-1.5 text-[11.5px] font-extrabold text-[#cbd5e1]">
              Featured Equipment
            </div>
            <div>
              {meta.featuredEquipment.map((eq) => (
                <Link
                  key={eq.href}
                  prefetch={false}
                  href={eq.href}
                  className="flex min-h-[32px] items-center border-b border-[#1c263b] px-3 py-1.5 text-[12px] font-bold text-[#60a5fa] hover:bg-[#151e2e]/70 hover:text-[#93c5fd]"
                >
                  {eq.label}
                </Link>
              ))}
            </div>

            <div className="border-b border-[#232e47] bg-[#161f33] px-3 py-1.5 text-[11.5px] font-extrabold text-[#cbd5e1]">
              Quick Guides
            </div>
            <div>
              {meta.quickGuides.map((guide) => (
                <Link
                  key={guide.href}
                  prefetch={false}
                  href={guide.href}
                  className="flex min-h-[32px] items-center border-b border-[#1c263b] last:border-b-0 px-3 py-1.5 text-[12px] font-bold text-[#60a5fa] hover:bg-[#151e2e]/70 hover:text-[#93c5fd]"
                >
                  {guide.label}
                </Link>
              ))}
            </div>
          </nav>
        </aside>

        {/* Column 2: Flat Sharp Center Editorial Column */}
        <main className="order-1 lg:order-2 min-w-0 rounded-none border border-[#232e47] bg-[#101624] px-3.5 py-4 sm:px-4 sm:py-5 space-y-5 text-[14px] leading-[1.65]">
          {children}
          <AdSlotBox variant="native" />
        </main>

        {/* Column 3: AppMedia Right Sidebar (#side 300px) */}
        <aside className="order-3 lg:col-span-2 xl:col-span-1 space-y-4 min-w-0">
          <AdSlotBox variant="sidebar" />

          <RightSidebarArticleTabs
            accentHex={accentHex}
            popularArticles={meta.popularArticles}
            latestUpdates={meta.latestUpdates}
            footerHref={isHub ? (guidesHref ?? `${hubHref}/guides`) : hubHref}
            footerLabel={isHub ? (guidesLabel ?? 'View All Strategy Guides') : `${gameTitle} Top`}
          />

          {/* Strategy Wikis AppMedia Underlined Heading + 3-Col Icon Grid */}
          <section className="space-y-2.5">
            <div className="relative border-b border-[#232e47] pb-1.5">
              <h2 className="text-[14px] font-black text-white">Strategy Wikis</h2>
              <span
                aria-hidden="true"
                style={{ backgroundColor: accentHex }}
                className="absolute bottom-[-1px] left-0 h-[3px] w-14"
              />
            </div>

            <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#101624]">
              <div className="grid grid-cols-3 gap-x-2 gap-y-3 p-3">
                {ALL_LIVE_WIKI_ICONS.map((wiki) => (
                  <Link
                    key={wiki.slug}
                    prefetch={false}
                    href={wiki.href}
                    className="group flex flex-col items-center text-center gap-1"
                  >
                    <img
                      src={wiki.iconUrl}
                      alt={wiki.name}
                      className={`h-[60px] w-[60px] rounded-xl border object-cover bg-[#080b12] transition-transform group-hover:-translate-y-0.5 ${
                        wiki.slug === gameSlug
                          ? 'border-[#38bdf8]'
                          : 'border-[#334155] group-hover:border-[#60a5fa]'
                      }`}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="line-clamp-2 w-full text-[11px] font-bold leading-tight text-[#60a5fa] group-hover:text-[#93c5fd] group-hover:underline">
                      {wiki.name}
                    </span>
                  </Link>
                ))}
              </div>
              <div className="border-t border-[#232e47] bg-[#141c2e] py-2 text-center">
                <Link
                  prefetch={false}
                  href="/#strategy-wikis"
                  className="text-[12px] font-bold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
                >
                  All Strategy Wikis →
                </Link>
              </div>
            </div>
          </section>
        </aside>
      </div>

      <div className="mx-auto max-w-[1150px] px-2 sm:px-0 pb-4">
        <AdSlotBox variant="duo-box" />
      </div>

      {/* Ultrawide Sticky Skyscrapers (>=1500px, fills side margins with zero content overlap) */}
      <aside
        aria-label="Partner side rails"
        className="pointer-events-none fixed inset-x-0 top-24 z-30 hidden min-[1500px]:flex justify-between px-3"
      >
        <div className="pointer-events-auto w-[164px]">
          <AdsterraSlot variant="skyscraper" minViewportWidth={1500} />
        </div>
        <div className="pointer-events-auto w-[164px]">
          <AdsterraSlot variant="half-skyscraper" minViewportWidth={1500} />
        </div>
      </aside>

      {/* Centered AppMedia Dark Wiki Footer */}
      <footer className="border-t border-[#1e293b] bg-[#06090f] py-8 text-[12px] text-[#9fb3d1]">
        <div className="mx-auto flex max-w-[1150px] flex-col items-center justify-center gap-3 px-4 text-center">
          <Link prefetch={false} href="/" className="inline-flex items-center gap-2 group">
            <AscalonMark size={26} className="h-[26px] w-[26px] shrink-0" />
            <span className="text-[15px] font-black tracking-tight text-white group-hover:text-[#38bdf8] transition-colors">
              ASCALON<span className="text-[#38bdf8]">.FUN</span>
            </span>
          </Link>

          <div className="flex flex-wrap items-center justify-center divide-x divide-[#26324d] text-[11.5px] font-semibold">
            <Link prefetch={false} href="/" className="px-3 py-0.5 hover:text-[#38bdf8]">
              Portal Top
            </Link>
            <Link prefetch={false} href="/#strategy-wikis" className="px-3 py-0.5 hover:text-[#38bdf8]">
              Strategy Wikis
            </Link>
            <Link prefetch={false} href="/#upcoming-calendar" className="px-3 py-0.5 hover:text-[#38bdf8]">
              Release Calendar
            </Link>
            <Link prefetch={false} href="/#recommended-ranking" className="px-3 py-0.5 hover:text-[#38bdf8]">
              Top Games
            </Link>
            <Link prefetch={false} href="/about" className="px-3 py-0.5 hover:text-[#38bdf8]">
              About
            </Link>
            <Link prefetch={false} href="/privacy" className="px-3 py-0.5 hover:text-[#38bdf8]">
              Privacy Policy
            </Link>
            <Link prefetch={false} href="/terms" className="px-3 py-0.5 hover:text-[#38bdf8]">
              Terms
            </Link>
          </div>

          <p className="text-[11px] text-[#64748b]">
            Copyright © Ascalon.fun — {footerNote}
          </p>
        </div>
      </footer>
    </div>
  );
}
