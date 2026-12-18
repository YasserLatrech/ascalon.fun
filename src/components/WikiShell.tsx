import React from 'react';
import Link from 'next/link';
import type { GameConfigEntity, CharacterEntity } from '../domain/schemas';
import { MobileWikiDrawer, type DrawerUnitSummary } from './micro/MobileWikiDrawer';
import { AdsterraSlot } from './micro/AnalyticsAndAds';
import { AscalonMark } from './micro/AscalonMark';
import { RightSidebarArticleTabs } from './micro/RightSidebarArticleTabs';
import { HomeHeader } from './medium/home/HomeHeader';
import {
  ALL_LIVE_WIKI_ICONS,
  WIKI_SIDEBAR_METADATA,
} from './medium/wikiSidebarData';

interface WikiShellProps {
  game: GameConfigEntity;
  topCharacters: CharacterEntity[];
  activeNav: 'portal' | 'tier-list' | 'reroll' | 'characters' | 'arcana';
  breadcrumbLabel?: string;
  children: React.ReactNode;
}

function ReservedSlotFrame({
  variant,
  minHeightClass,
  children,
}: {
  readonly variant: string;
  readonly minHeightClass: string;
  readonly children: React.ReactNode;
}) {
  return (
    <div data-reserved-ad={variant} className={`w-full ${minHeightClass}`}>
      {children}
    </div>
  );
}

export function WikiShell({
  game,
  topCharacters,
  activeNav,
  breadcrumbLabel,
  children,
}: WikiShellProps) {
  const starMeta = WIKI_SIDEBAR_METADATA.starsavior;
  const isPortal = activeNav === 'portal';

  const navGroups = [
    {
      heading: 'Rankings & Tier Lists',
      links: [
        { key: 'portal', label: 'Star Savior Wiki Top', href: '/starsavior', badge: '' },
        { key: 'tier-list', label: 'Strongest Character Tier List', href: '/starsavior/tier-list', badge: '' },
        { key: 'arcana', label: 'Strongest Arcana Tier List', href: '/starsavior/arcana', badge: '' },
        { key: 'pvp-tier', label: 'PvP Gauntlet Tier List', href: '/starsavior/guides/pvp-tier-list', badge: '' },
        { key: 'reroll', label: 'Reroll Tier List & Stopping Line', href: '/starsavior/reroll', badge: '' },
        { key: 'sr-chars', label: 'Recommended SR Characters', href: '/starsavior/guides/sr-characters', badge: '' },
        { key: 'sr-arcana', label: 'Recommended SR Arcana', href: '/starsavior/guides/sr-arcana', badge: '' },
      ],
    },
    {
      heading: 'Database & Tools',
      links: [
        { key: 'characters', label: 'All 61 Characters List', href: '/starsavior/characters', badge: '' },
        { key: 'arcana-db', label: 'All 85 Arcana Cards List', href: '/starsavior/arcana#arcana-complete-database', badge: '' },
        { key: 'event-checker', label: 'Journey Event Choice Checker', href: '/starsavior/guides/event-choice-checker', badge: '' },
        { key: 'char-tier-maker', label: 'Character Tier Maker Tool', href: '/starsavior/guides/character-tier-maker', badge: '' },
      ],
    },
    {
      heading: 'Strategy Guides',
      links: [
        { key: 'gacha', label: 'Active Gacha & Pull Priority', href: '/starsavior#gacha-section', badge: '' },
        { key: 'journey', label: 'Rescue Journey Hard Guide', href: '/starsavior/guides/rescue-journey-guide', badge: '' },
        { key: 'operations', label: 'Cube Palace & Operations', href: '/starsavior/guides/cube-palace', badge: '' },
        { key: 'beginner', label: 'Beginner Early-Game Guide', href: '/starsavior/guides/beginner-progression', badge: '' },
        { key: 'codes', label: 'Active Coupon Codes List', href: '/starsavior/guides/promo-codes', badge: '' },
      ],
    },
  ];

  const horizontalTabs = [
    { key: 'portal', label: 'Wiki Top', shortLabel: 'Top', href: '/starsavior' },
    { key: 'tier-list', label: 'Tier List', shortLabel: 'Tier', href: '/starsavior/tier-list' },
    { key: 'reroll', label: 'Reroll', shortLabel: 'Reroll', href: '/starsavior/reroll' },
    { key: 'characters', label: 'Characters', shortLabel: 'Chars', href: '/starsavior/characters' },
    { key: 'arcana', label: 'Arcana', shortLabel: 'Arcana', href: '/starsavior/arcana' },
    { key: 'guides', label: 'Guides', shortLabel: 'Guides', href: '/starsavior/guides' },
  ];

  const drawerTopUnits: DrawerUnitSummary[] = topCharacters.slice(0, 10).map((unit) => ({
    slug: unit.slug,
    name: unit.name,
    imageUrl: unit.imageUrl,
    element: unit.element,
    role: unit.role,
    tierLabel: unit.staticData?.appMediaTier || unit.overallTier,
  }));

  return (
    <div className="min-h-screen flex flex-col bg-[#080b12] text-[#e2e8f0]">
      {/* Shared Static AppMedia 2-Row Portal Header */}
      <HomeHeader isPortalHome={false} activeRoute="/starsavior" />

      {/* AppMedia Content Frame Header: Clean Sharp Banner on Hub OR Compact Bar on Subpages + Edge-to-Edge Tabs */}
      <div className="mx-auto w-full max-w-[1150px] px-2 sm:px-0">
        {isPortal ? (
          <div className="relative aspect-[1150/307] w-full overflow-hidden rounded-none border-x border-[#232e47] bg-[#0b101b]">
            <img
              src={starMeta.bannerUrl}
              alt={`${game.name} Wiki`}
              className={`block h-full w-full object-cover ${starMeta.bannerObjectPosition ?? 'object-center'}`}
              loading="eager"
              decoding="sync"
            />
            <div className="lg:hidden absolute top-2.5 right-2.5">
              <MobileWikiDrawer
                navGroups={navGroups}
                activeNav={activeNav}
                elementsConfig={game.elementsConfig}
                topCharacters={drawerTopUnits}
              />
            </div>
          </div>
        ) : (
          <div className="flex min-h-[56px] items-center justify-between gap-3 rounded-none border-x border-b border-[#232e47] bg-[#101624] px-3.5 py-2">
            <Link prefetch={false} href="/starsavior" className="flex min-w-0 items-center gap-3 group">
              <img
                src={game.iconUrl}
                alt={game.name}
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 rounded-lg border border-[#334155] object-cover"
              />
              <span className="truncate text-[16px] font-black tracking-tight text-white group-hover:text-[#38bdf8] transition-colors">
                {game.name} Wiki
              </span>
            </Link>
            <div className="lg:hidden shrink-0">
              <MobileWikiDrawer
                navGroups={navGroups}
                activeNav={activeNav}
                elementsConfig={game.elementsConfig}
                topCharacters={drawerTopUnits}
              />
            </div>
          </div>
        )}

        {/* Attached Edge-to-Edge Full-Width Horizontal Tab Navigation Bar */}
        <nav
          aria-label="Star Savior Navigation Tabs"
          className="rounded-none border border-[#232e47] border-t-0 bg-[#101624]"
        >
          <div className="no-scrollbar flex min-h-[44px] items-stretch overflow-x-auto divide-x divide-[#232e47]">
            {horizontalTabs.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <Link
                  key={item.key}
                  prefetch={false}
                  href={item.href}
                  className={`flex flex-1 min-w-[82px] items-center justify-center whitespace-nowrap rounded-none px-2.5 py-2 text-[12px] font-bold transition-colors ${
                    isActive
                      ? 'bg-[#38bdf8] font-black text-[#04111f]'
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

        {/* Top Leaderboard Reserved Ad Zone */}
        <div className="pt-3 pb-1">
          <ReservedSlotFrame variant="leaderboard" minHeightClass="min-h-[60px] md:min-h-[90px]">
            <AdsterraSlot variant="leaderboard" />
          </ReservedSlotFrame>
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
              <Link prefetch={false} href="/starsavior" className="shrink-0 font-bold text-[#60a5fa] hover:underline">
                {game.name} Wiki
              </Link>
              <span className="shrink-0 text-[#475569]">›</span>
              <span className="truncate font-semibold text-[#e2e8f0]">{breadcrumbLabel}</span>
            </>
          ) : (
            <span className="truncate font-semibold text-[#e2e8f0]">{game.name} Wiki</span>
          )}
        </nav>
      </div>

      {/* AppMedia 3-Column Layout: 245px Left Menu + Center Article + 300px Right Sidebar */}
      <div className="mx-auto w-full max-w-[1150px] flex-1 px-2 sm:px-0 pb-8 grid grid-cols-1 lg:grid-cols-[225px_minmax(0,1fr)] xl:grid-cols-[245px_minmax(0,1fr)_300px] gap-4 items-start">
        {/* Column 1: Single Continuous Categorized AppMedia Left Menu */}
        <aside className="order-2 lg:order-1 min-w-0">
          <nav
            aria-label="Star Savior Side Menu"
            className="overflow-hidden rounded-none border border-[#232e47] bg-[#101624]"
          >
            <div className="border-b border-[#232e47] border-l-[5px] border-l-[#38bdf8] bg-[#101624] px-3 py-2.5 text-[13px] font-black text-white">
              STAR SAVIOR WIKI
            </div>

            {navGroups.map((group) => (
              <div key={group.heading}>
                <div className="border-b border-[#232e47] bg-[#161f33] px-3 py-1.5 text-[11.5px] font-extrabold text-[#cbd5e1]">
                  {group.heading}
                </div>
                <div>
                  {group.links.map((ln) => {
                    const active = activeNav === ln.key;
                    return (
                      <Link
                        key={ln.href}
                        href={ln.href}
                        prefetch={false}
                        className={`flex min-h-[34px] items-center justify-between border-b border-[#1c263b] px-3 py-1.5 text-[12px] font-bold transition-colors ${
                          active
                            ? 'border-l-[3px] border-l-[#38bdf8] bg-[#151e2e] font-extrabold text-[#38bdf8]'
                            : 'text-[#60a5fa] hover:bg-[#151e2e]/70 hover:text-[#93c5fd]'
                        }`}
                      >
                        <span>{ln.label}</span>
                        {ln.badge && (
                          <span className="text-[10.5px] font-bold text-[#9fb3d1]">{ln.badge}</span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Attributes & Classes Strip */}
            <div className="border-b border-[#232e47] bg-[#161f33] px-3 py-1.5 text-[11.5px] font-extrabold text-[#cbd5e1]">
              Attributes
            </div>
            <div className="grid grid-cols-5 gap-1.5 border-b border-[#232e47] p-2.5">
              {game.elementsConfig.map((el) => (
                <Link
                  key={el.key}
                  prefetch={false}
                  href="/starsavior/characters"
                  title={el.label}
                  className="flex flex-col items-center gap-0.5 rounded-[2px] border border-[#1c263b] bg-[#0b101b] px-1 py-1 hover:border-[#38bdf8] transition-colors"
                >
                  <img
                    src={el.iconUrl}
                    alt={el.label}
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px] object-contain"
                  />
                  <span className="truncate text-[9.5px] font-bold text-[#9fb3d1]">
                    {el.label}
                  </span>
                </Link>
              ))}
            </div>

            {/* Top Characters */}
            <div className="border-b border-[#232e47] bg-[#161f33] px-3 py-1.5 text-[11.5px] font-extrabold text-[#cbd5e1]">
              Top Characters
            </div>
            <div>
              {topCharacters.slice(0, 6).map((unit) => (
                <Link
                  key={unit.slug}
                  prefetch={false}
                  href={`/starsavior/characters/${unit.slug}`}
                  className="group flex items-center gap-2 border-b border-[#1c263b] last:border-b-0 px-3 py-1.5 hover:bg-[#151e2e] transition-colors"
                >
                  <img
                    src={unit.imageUrl}
                    alt={unit.name}
                    width={32}
                    height={32}
                    className="h-8 w-8 shrink-0 rounded-[3px] border border-[#334155] bg-[#080b12] object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="min-w-0 flex-1 truncate text-[12px] font-bold text-[#60a5fa] group-hover:text-[#93c5fd] group-hover:underline">
                    {unit.name}
                  </span>
                  <span className="shrink-0 rounded-[2px] border border-rose-500/40 bg-rose-500/15 px-1 py-0.2 text-[10px] font-black text-rose-300">
                    {unit.staticData?.appMediaTier || unit.overallTier}
                  </span>
                </Link>
              ))}
            </div>
          </nav>

          <div className="mt-4 hidden lg:flex justify-center">
            <AdsterraSlot variant="half-skyscraper" />
          </div>
        </aside>

        {/* Column 2: Flat Sharp Center Editorial Column */}
        <main className="order-1 lg:order-2 min-w-0 rounded-none border border-[#232e47] bg-[#101624] px-3.5 py-4 sm:px-4 sm:py-5 space-y-5 text-[14px] leading-[1.65]">
          {children}
          <ReservedSlotFrame variant="midbanner" minHeightClass="min-h-[70px] sm:min-h-[90px]">
            <AdsterraSlot variant="midbanner" />
          </ReservedSlotFrame>
          <ReservedSlotFrame variant="native" minHeightClass="min-h-[110px]">
            <AdsterraSlot variant="native" />
          </ReservedSlotFrame>
        </main>

        {/* Column 3: AppMedia Right Sidebar (#side 300px) */}
        <aside className="order-3 lg:col-span-2 xl:col-span-1 space-y-4 min-w-0">
          <ReservedSlotFrame variant="sidebar" minHeightClass="min-h-[250px]">
            <AdsterraSlot variant="sidebar" />
          </ReservedSlotFrame>

          <RightSidebarArticleTabs
            accentHex="#38bdf8"
            popularArticles={starMeta.popularArticles}
            latestUpdates={starMeta.latestUpdates}
            footerHref={isPortal ? '/starsavior/guides' : '/starsavior'}
            footerLabel={isPortal ? 'View All Strategy Guides' : 'Star Savior Wiki Top'}
          />

          <ReservedSlotFrame variant="sidebar" minHeightClass="min-h-[250px]">
            <AdsterraSlot variant="sidebar" />
          </ReservedSlotFrame>

          {/* Strategy Wikis AppMedia Underlined Heading + 3-Col Icon Grid */}
          <section className="space-y-2.5">
            <div className="relative border-b border-[#232e47] pb-1.5">
              <h2 className="text-[14px] font-black text-white">Strategy Wikis</h2>
              <span
                aria-hidden="true"
                className="absolute bottom-[-1px] left-0 h-[3px] w-14 bg-[#38bdf8]"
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
                        wiki.slug === 'starsavior'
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

          <ReservedSlotFrame variant="sidebar" minHeightClass="min-h-[250px]">
            <AdsterraSlot variant="sidebar" />
          </ReservedSlotFrame>
        </aside>
      </div>

      <div className="mx-auto max-w-[1150px] px-2 sm:px-0 pb-4">
        <ReservedSlotFrame variant="duo-box" minHeightClass="min-h-[250px]">
          <AdsterraSlot variant="duo-box" />
        </ReservedSlotFrame>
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
            <Link prefetch={false} href="/starsavior" className="px-3 py-0.5 hover:text-[#38bdf8]">
              Star Savior Top
            </Link>
            <Link prefetch={false} href="/starsavior/tier-list" className="px-3 py-0.5 hover:text-[#38bdf8]">
              Tier List
            </Link>
            <Link prefetch={false} href="/starsavior/reroll" className="px-3 py-0.5 hover:text-[#38bdf8]">
              Reroll Guide
            </Link>
            <Link prefetch={false} href="/starsavior/characters" className="px-3 py-0.5 hover:text-[#38bdf8]">
              Characters (61)
            </Link>
            <Link prefetch={false} href="/starsavior/arcana" className="px-3 py-0.5 hover:text-[#38bdf8]">
              Arcana (85)
            </Link>
          </div>

          <p className="text-[11px] text-[#64748b]">
            Copyright © Ascalon.fun — Star Savior Strategy Wiki &amp; Database.
          </p>
        </div>
      </footer>
    </div>
  );
}
