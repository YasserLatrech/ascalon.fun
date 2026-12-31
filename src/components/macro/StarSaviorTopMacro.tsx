import React from 'react';
import Link from 'next/link';
import type { GameWikiDataset } from '@/domain/schemas';
import {
  AppMediaBannerH2,
  AppMediaH3,
  AppMediaGraphicButtonGrid,
  AppMediaIconCell,
} from '@/components/micro/AppMediaHeadings';
import { AppMediaLatestUpdatesTabs } from '@/components/medium/AppMediaTocAndWidgets';
import { AppMediaStrategyFooter } from '@/components/medium/AppMediaStrategyBlocks';
import { STAR_SAVIOR_PORTAL_FAQS } from '@/application/seo.service';
import { FaqAccordion } from '@/components/micro/FaqAccordion';
import { LiveJstCountdown } from '@/components/micro/LiveJstCountdown';

const TOP_INDEX_CELLS = [
  { label: 'Latest News', href: '#latest-updates' },
  { label: 'Rankings', href: '#rankings-section' },
  { label: 'Useful Tools', href: '#useful-tools' },
  { label: 'Gacha', href: '#gacha-section' },
  { label: 'Events', href: '#events-section' },
  { label: 'Rescue Journey', href: '#rescue-journey' },
  { label: 'Operations', href: '#operations-section' },
  { label: 'Cube Palace', href: '#cube-palace' },
  { label: 'Strategy Guides', href: '#recommended-guides' },
  { label: 'Mechanics Test', href: '#mechanics-verification' },
  { label: 'Beginner Guide', href: '#beginner-guides' },
  { label: 'Characters', href: '#characters-section' },
  { label: 'Arcana', href: '#arcana-section' },
  { label: 'Database', href: '#database-section' },
  { label: 'Coupon Codes', href: '/starsavior/guides/promo-codes' },
  { label: 'FAQ', href: '#faq-section' },
  { label: 'Game Info', href: '#basic-game-info' },
  { label: 'Comments', href: '#reader-comments' },
];

export function StarSaviorTopMacro({ dataset }: { dataset: GameWikiDataset }) {
  const { game, characters, arcana } = dataset;
  const ssrChars = characters.filter((c) => c.rarity === 'SSR');
  const srChars = characters.filter((c) => c.rarity === 'SR');
  const ssrArcana = arcana.filter((a) => a.rarity === 'SSR');
  const srArcana = arcana.filter((a) => a.rarity === 'SR');
  const rArcana = arcana.filter((a) => a.rarity === 'R');
  const featuredMetaChars = ssrChars.filter((c) => {
    const t = c.staticData?.appMediaTier || c.overallTier;
    return t === 'SSS' || t === 'SS';
  });
  const featuredMetaArcana = ssrArcana.filter((a) => {
    const t = a.staticData?.appMediaTier || a.tier;
    return t === 'SSS' || t === 'SS';
  });

  const sera = characters.find((c) => c.slug === 'sera');
  const roberta = characters.find((c) => c.slug === 'roberta');
  const dressCarnelia = characters.find((c) => c.slug === 'dress-carnelia');
  const dressLacy = characters.find((c) => c.slug === 'dress-lacy');
  const witchOfFavoritism = characters.find((c) => c.slug === 'witch-of-favoritism');
  const guile = characters.find((c) => c.slug === 'guile');
  const bunnyScarlet = characters.find((c) => c.slug === 'bunny-scarlet');
  const bunnyClaire = characters.find((c) => c.slug === 'bunny-claire');
  const maidCeres = characters.find((c) => c.slug === 'maid-ceres');
  const bunnyFrey = characters.find((c) => c.slug === 'bunny-frey');
  const myMistake =
    arcana.find((a) => a.slug === 'arcana-80690539' || a.name === 'Aah... My Mistake?') || ssrArcana[0];
  const robertaArcana =
    arcana.find((a) => a.name === 'Responsibility Atop a Pile of Paperwork') || ssrArcana[0];
  const dedicationToYou =
    arcana.find((a) => a.slug === 'arcana-80621320' || a.name === 'A Dedication to You') || ssrArcana[0];
  const danceAtDawn =
    arcana.find((a) => a.slug === 'arcana-80658079' || a.name === 'Dance at Dawn') || ssrArcana[0];
  const endlessDance =
    arcana.find((a) => a.slug === 'arcana-80556268' || a.name === 'Endless Dance') || ssrArcana[0];
  const fadedDream =
    arcana.find((a) => a.slug === 'arcana-80556271' || a.name === 'Faded Dream') || ssrArcana[0];
  const boldBunnyGirl =
    arcana.find(
      (a) => a.slug === 'arcana-79534220' || a.name === 'The Great and Amazing Bunny Girl'
    ) || ssrArcana[0];
  const perfectBunnyGirl =
    arcana.find((a) => a.name === 'The Perfect Bunny Girl') || ssrArcana[0];
  const gruelingOrdeal =
    arcana.find(
      (a) =>
        a.slug === 'arcana-80521390' ||
        a.name === 'Grueling Ordeal'
    ) || ssrArcana[0];
  const masterpiece =
    arcana.find((a) => a.name === 'The Indomitable Masterpiece') || ssrArcana[1];

  return (
    <div className="space-y-6">
      {/* =====================================================================
       * SECTION 0: INTRO HEADER + 6 QUICK SHORTCUTS + 18-CELL TOC
       * ===================================================================== */}
      <header className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2 text-[12px] text-[#b4c3d8] border-b border-[#232e47] pb-2">
          <span className="font-semibold text-[#93c5fd]">
            Star Savior Wiki · {game.patchVersion}
          </span>
          <span>Updated Dec 31, 2026 JST</span>
        </div>

        <div className="flex items-center gap-3.5">
          <img
            src={game.iconUrl}
            alt="Star Savior"
            className="h-14 w-14 rounded-lg border border-[#334155] object-cover shrink-0"
            loading="eager"
          />
          <div>
            <h1 className="text-[20px] sm:text-[21px] font-black leading-snug tracking-tight text-white">
              Star Savior Strategy Wiki | Complete English Guide & Database
            </h1>
            <p className="mt-1 text-[13.5px] text-[#e8eff8] leading-relaxed">
              Complete Star Savior strategy wiki featuring Strongest Character & Arcana Tier Lists, Reroll Rankings, Journey Event Choice Checker, all {characters.length} playable Saviors, and all {arcana.length} Arcana cards.
            </p>
          </div>
        </div>

        {/* 6 Featured Intro Anchors (Exact AppMedia Intro Bar) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {[
            { href: '/starsavior/reroll', label: 'Reroll Rankings' },
            { href: '/starsavior/tier-list', label: 'Strongest Character Ranking' },
            { href: '/starsavior/guides/promo-codes', label: 'Coupon Codes List' },
            { href: '/starsavior/guides/event-choice-checker', label: 'Journey Event Choice Checker' },
            { href: '/starsavior/guides/party-formations', label: 'Strongest Party Formations' },
            { href: '/starsavior/arcana', label: 'Strongest Arcana Ranking' },
          ].map((item) => (
            <Link prefetch={false}
              key={item.href}
              href={item.href}
              className="flex items-center justify-center rounded-none border border-[#232e47] bg-[#0e1422] hover:bg-[#151e2e] hover:border-[#38bdf8] px-2.5 py-2 text-center text-[13px] font-extrabold text-[#60a5fa] hover:text-[#93c5fd] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* 18-Cell Top Page Index Table (Collapsed by default) */}
        <details className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422]">
          <summary className="cursor-pointer select-none border-b border-[#232e47] bg-[#161f33] px-3.5 py-2 text-center text-[12.5px] font-extrabold text-[#e2e8f0] hover:text-white">
            Jump to Section (18)
          </summary>
          <div className="grid grid-cols-2 sm:grid-cols-3 divide-x divide-y divide-[#1e293b]">
            {TOP_INDEX_CELLS.map((cell) =>
              cell.href.startsWith('/') ? (
                <Link prefetch={false}
                  key={cell.label}
                  href={cell.href}
                  className="flex items-center justify-center px-2 py-2 text-center text-[12px] font-bold text-[#60a5fa] hover:bg-[#17223b] hover:text-[#93c5fd] transition-colors"
                >
                  {cell.label}
                </Link>
              ) : (
                <a
                  key={cell.label}
                  href={cell.href}
                  className="flex items-center justify-center px-2 py-2 text-center text-[12px] font-bold text-[#60a5fa] hover:bg-[#17223b] hover:text-[#93c5fd] transition-colors"
                >
                  {cell.label}
                </a>
              )
            )}
          </div>
        </details>
      </header>

      {/* =====================================================================
       * SECTION 1: LATEST UPDATES (h2_001_latest-news.webp + icon_002.webp)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3.5">
        <AppMediaBannerH2
          id="latest-updates"
          bannerSrc="/banners/starsavior/h2/h2_001_latest-news.webp"
          bannerAlt="Star Savior Latest Strategy Updates"
          badge="LIVE"
        >
          Star Savior Latest Strategy Updates
        </AppMediaBannerH2>

        <AppMediaLatestUpdatesTabs />

        <div className="overflow-hidden rounded border border-[#28354e] bg-[#131d31] px-3 py-2.5 text-center">
          <Link prefetch={false}
            href="/starsavior/guides/patch-notes"
            className="inline-flex items-center gap-1.5 text-[13.5px] sm:text-[14.5px] font-extrabold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
          >
            <span className="text-[11.5px] text-[#3b82f6]">▶</span>
            <span>Latest Update & Maintenance Summary</span>
          </Link>
        </div>

        {/* Star Savior Strategy Team Box (icon_002.webp) */}
        <div className="rounded border border-[#28354e] bg-[#0f1626] p-3.5 flex items-center gap-3.5">
          <img
            src="/banners/starsavior/icons/icon_002.webp"
            alt="Star Savior Strategy Team"
            width={60}
            height={60}
            className="h-14 w-14 rounded-lg border border-[#3b82f6]/50 object-cover shrink-0"
            loading="eager"
          />
          <div className="space-y-1 min-w-0 flex-1">
            <div className="text-[14.5px] font-extrabold text-[#f8fafc]">
              Star Savior Strategy Team
            </div>
            <p className="text-[13.5px] text-[#e8eff8] leading-relaxed">
              Delivering complete English Star Savior tier lists, in-game mechanics verification, Rescue Journey choice lookups, and Cosmo Gate boss formations!
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * SECTION 2: RANKINGS (h2_003_rankings.webp + btn_004..btn_009)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3.5">
        <AppMediaBannerH2
          id="rankings-section"
          bannerSrc="/banners/starsavior/h2/h2_003_rankings.webp"
          bannerAlt="Star Savior Rankings"
        >
          Star Savior Rankings
        </AppMediaBannerH2>

        <AppMediaGraphicButtonGrid
          items={[
            {
              href: '/starsavior/tier-list',
              label: 'Strongest Characters',
              bannerSrc: '/banners/starsavior/buttons/btn_004.webp',
            },
            {
              href: '/starsavior/arcana',
              label: 'The Strongest Arcana',
              bannerSrc: '/banners/starsavior/buttons/btn_005.webp',
            },
            {
              href: '/starsavior/guides/pvp-tier-list',
              label: 'The Strongest PvP Characters',
              bannerSrc: '/banners/starsavior/buttons/btn_006.webp',
            },
            {
              href: '/starsavior/reroll',
              label: 'Reroll Rankings',
              bannerSrc: '/banners/starsavior/buttons/btn_007.webp',
            },
            {
              href: '/starsavior/guides/sr-characters',
              label: 'Recommended SR Characters',
              bannerSrc: '/banners/starsavior/buttons/btn_008.webp',
            },
            {
              href: '/starsavior/guides/sr-arcana',
              label: 'SR Arcana Recommendation',
              bannerSrc: '/banners/starsavior/buttons/btn_009.webp',
            },
          ]}
        />
      </section>

      {/* =====================================================================
       * SECTION 3: USEFUL STRATEGY TOOLS (h2_010_tools.webp + btn_011..btn_013)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3.5">
        <AppMediaBannerH2
          id="useful-tools"
          bannerSrc="/banners/starsavior/h2/h2_010_tools.webp"
          bannerAlt="Star Savior Useful Strategy Tools"
        >
          Star Savior Useful Strategy Tools
        </AppMediaBannerH2>

        <AppMediaGraphicButtonGrid
          items={[
            {
              href: '/starsavior/guides/event-choice-checker',
              label: 'Journey Event Choice Checker',
              bannerSrc: '/banners/starsavior/buttons/btn_013.webp',
            },
            {
              href: '/starsavior/tier-list',
              label: 'Character Tier Ranking',
              bannerSrc: '/banners/starsavior/buttons/btn_011.webp',
            },
            {
              href: '/starsavior/arcana',
              label: 'Arcana Card Ranking',
              bannerSrc: '/banners/starsavior/buttons/btn_012.webp',
            },
          ]}
        />
      </section>

      {/* =====================================================================
       * SECTION 4: GACHA (h2_014_gacha.webp + Active Gacha + btn_015..btn_018)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3.5">
        <AppMediaBannerH2
          id="gacha-section"
          bannerSrc="/banners/starsavior/h2/h2_014_gacha.webp"
          bannerAlt="Star Savior Gacha"
        >
          Star Savior Gacha
        </AppMediaBannerH2>

        <div className="overflow-hidden rounded border border-[#28354e] bg-[#0f1626]">
          <div className="border-b border-[#28354e] bg-[#162136] px-3 py-2 text-center text-[13.5px] font-extrabold text-[#dbeafe]">
            Currently Held Observation Gachas
          </div>
          <div className="divide-y divide-[#28354e]">
            {/* Active NEW: Sera & Aah... My Mistake? Pickup Gacha */}
            <div className="p-3.5 space-y-3 bg-[#101c31]/60">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                <Link prefetch={false}
                  href="/starsavior/characters/sera"
                  className="text-[14.5px] font-extrabold text-[#38bdf8] hover:underline"
                >
                  NEW: Sera &amp; &quot;Aah... My Mistake?&quot; Pickup Gacha (Cafe Strega)
                </Link>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-emerald-500/20 border border-emerald-400/40 px-1.5 py-0.5 text-[10.5px] font-black uppercase text-emerald-300">
                    LIVE
                  </span>
                  <span className="text-[11.5px] font-semibold text-[#b8c7dc]">
                    Dec 31 – Jan 15, 2027 JST
                  </span>
                  <LiveJstCountdown targetIso="2027-01-15T04:00:00+09:00" prefix="Ends in" compact />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center text-[13.5px]">
                <div className="rounded border border-[#243049] bg-[#131c2e] p-2">
                  <div className="text-[11.5px] font-bold text-[#c8d4e6]">Character (SS Defender)</div>
                  <div className="mt-0.5 text-[14.5px] font-black text-[#fbbf24]">★★★★★</div>
                </div>
                <div className="rounded border border-[#243049] bg-[#131c2e] p-2">
                  <div className="text-[11.5px] font-bold text-[#c8d4e6]">Arcana (A Health)</div>
                  <div className="mt-0.5 text-[14.5px] font-black text-[#fbbf24]">★★☆☆☆</div>
                </div>
              </div>
              <div>
                <div className="text-[12.5px] font-bold text-[#93c5fd] mb-2">Pickup Targets:</div>
                <div className="flex items-center gap-4">
                  {sera && (
                    <AppMediaIconCell
                      href={`/starsavior/characters/${sera.slug}`}
                      name={sera.name}
                      imageUrl={sera.imageUrl}
                      rarity="SSR"
                      topLeftIconUrl={sera.staticData?.attributeIconUrl}
                      topRightIconUrl={sera.staticData?.classIconUrl}
                    />
                  )}
                  {myMistake && (
                    <AppMediaIconCell
                      href={`/starsavior/arcana#${myMistake.slug}`}
                      name={myMistake.name}
                      imageUrl={myMistake.imageUrl}
                      rarity="SSR"
                      topLeftIconUrl={myMistake.staticData?.statTagIconUrl}
                      badgeText="SSR"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Active Rerun: Roberta Pickup Gacha */}
            <div className="p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                <Link prefetch={false}
                  href="/starsavior/characters/roberta"
                  className="text-[14.5px] font-extrabold text-[#60a5fa] hover:underline"
                >
                  Roberta Rerun Pickup Gacha
                </Link>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-sky-500/20 border border-sky-400/40 px-1.5 py-0.5 text-[10.5px] font-black uppercase text-sky-300">
                    RERUN
                  </span>
                  <span className="text-[11.5px] font-semibold text-[#b8c7dc]">
                    Dec 24 – Jan 6, 2027
                  </span>
                  <LiveJstCountdown targetIso="2027-01-06T04:00:00+09:00" prefix="Ends in" compact />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center text-[13.5px]">
                <div className="rounded border border-[#243049] bg-[#131c2e] p-2">
                  <div className="text-[11.5px] font-bold text-[#c8d4e6]">Character (Star Striker)</div>
                  <div className="mt-0.5 text-[14.5px] font-black text-[#fbbf24]">★★★★☆</div>
                </div>
                <div className="rounded border border-[#243049] bg-[#131c2e] p-2">
                  <div className="text-[11.5px] font-bold text-[#c8d4e6]">Arcana</div>
                  <div className="mt-0.5 text-[14.5px] font-black text-[#fbbf24]">★★★☆☆</div>
                </div>
              </div>
              <div>
                <div className="text-[12.5px] font-bold text-[#93c5fd] mb-2">Pickup Targets:</div>
                <div className="flex items-center gap-4">
                  {roberta && (
                    <AppMediaIconCell
                      href={`/starsavior/characters/${roberta.slug}`}
                      name={roberta.name}
                      imageUrl={roberta.imageUrl}
                      rarity="SSR"
                      topLeftIconUrl={roberta.staticData?.attributeIconUrl}
                      topRightIconUrl={roberta.staticData?.classIconUrl}
                    />
                  )}
                  {robertaArcana && (
                    <AppMediaIconCell
                      href={`/starsavior/arcana#${robertaArcana.slug}`}
                      name={robertaArcana.name}
                      imageUrl={robertaArcana.imageUrl}
                      rarity="SSR"
                      topLeftIconUrl={robertaArcana.staticData?.statTagIconUrl}
                      badgeText="SSR"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Ending Soon: Carnelia: Nightfall's Eve Pickup Gacha */}
            <div className="p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                <Link prefetch={false}
                  href="/starsavior/characters/dress-carnelia"
                  className="text-[14.5px] font-extrabold text-[#60a5fa] hover:underline"
                >
                  Carnelia: Nightfall&apos;s Eve Pickup Gacha
                </Link>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11.5px] font-semibold text-amber-200">
                    Ends Jan 1, 2027 04:00 JST
                  </span>
                  <LiveJstCountdown targetIso="2027-01-01T04:00:00+09:00" prefix="Ends in" compact />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center text-[13.5px]">
                <div className="rounded border border-[#243049] bg-[#131c2e] p-2">
                  <div className="text-[11.5px] font-bold text-[#c8d4e6]">Character</div>
                  <div className="mt-0.5 text-[14.5px] font-black text-[#fbbf24]">★★★★★</div>
                </div>
                <div className="rounded border border-[#243049] bg-[#131c2e] p-2">
                  <div className="text-[11.5px] font-bold text-[#c8d4e6]">Arcana</div>
                  <div className="mt-0.5 text-[14.5px] font-black text-[#fbbf24]">★★★☆☆</div>
                </div>
              </div>
              <div>
                <div className="text-[12.5px] font-bold text-[#93c5fd] mb-2">Pickup Targets:</div>
                <div className="flex items-center gap-4">
                  {dressCarnelia && (
                    <AppMediaIconCell
                      href={`/starsavior/characters/${dressCarnelia.slug}`}
                      name={dressCarnelia.name}
                      imageUrl={dressCarnelia.imageUrl}
                      rarity="SSR"
                      topLeftIconUrl={dressCarnelia.staticData?.attributeIconUrl}
                      topRightIconUrl={dressCarnelia.staticData?.classIconUrl}
                    />
                  )}
                  {danceAtDawn && (
                    <AppMediaIconCell
                      href={`/starsavior/arcana#${danceAtDawn.slug}`}
                      name={danceAtDawn.name}
                      imageUrl={danceAtDawn.imageUrl}
                      rarity="SSR"
                      topLeftIconUrl={danceAtDawn.staticData?.statTagIconUrl}
                      badgeText="SSR"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-[#28354e] bg-[#131d31] px-3 py-2.5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center">
            <Link prefetch={false}
              href="/starsavior/guides/which-gacha-to-pull"
              className="inline-flex items-center gap-1.5 text-[13.5px] sm:text-[14.5px] font-extrabold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
            >
              <span className="text-[11.5px] text-[#3b82f6]">▶</span>
              <span>Which Gacha Banner Should You Pull?</span>
            </Link>
            <Link prefetch={false}
              href="/starsavior/characters/sera"
              className="inline-flex items-center gap-1.5 text-[13.5px] sm:text-[14px] font-extrabold text-amber-300 hover:text-amber-200 hover:underline"
            >
              <span className="text-[11.5px] text-amber-400">▶</span>
              <span>Sera (SS Star Defender) Full Build &amp; Pull Verdict (Next: Hazel Jan 14)</span>
            </Link>
          </div>
        </div>

        {/* Concluded Pickup Gachas Archive (Collapsed by Default so Active Section Stays Fresh) */}
        <details className="overflow-hidden rounded border border-[#243049] bg-[#0c1220]">
          <summary className="cursor-pointer select-none px-3.5 py-2.5 text-[12.5px] font-extrabold text-[#9fb3d1] hover:text-white flex items-center justify-between gap-2">
            <span>Recently Concluded Gacha Banners (Archive — Dec &amp; Nov Pickups)</span>
            <span className="rounded bg-slate-800/80 border border-slate-600/50 px-2 py-0.5 text-[10.5px] font-extrabold uppercase text-slate-300">
              7 ENDED
            </span>
          </summary>
          <div className="border-t border-[#243049] divide-y divide-[#28354e]">
            {/* Lacy: Butterfly Dream (Concluded Dec 25 JST) */}
            <div className="p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                <Link prefetch={false}
                  href="/starsavior/characters/dress-lacy"
                  className="text-[14px] font-extrabold text-[#60a5fa] hover:underline"
                >
                  Lacy: Butterfly Dream Limited Pickup
                </Link>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-slate-700/60 border border-slate-500/40 px-2 py-0.5 text-[11px] font-bold text-slate-200">
                    Concluded 2026/12/25 04:00 JST
                  </span>
                  <span className="rounded bg-slate-800/80 border border-slate-600/50 px-2 py-0.5 text-[10.5px] font-extrabold uppercase text-slate-300">
                    ENDED
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {dressLacy && (
                  <AppMediaIconCell
                    href={`/starsavior/characters/${dressLacy.slug}`}
                    name={dressLacy.name}
                    imageUrl={dressLacy.imageUrl}
                    rarity="SSR"
                    topLeftIconUrl={dressLacy.staticData?.attributeIconUrl}
                    topRightIconUrl={dressLacy.staticData?.classIconUrl}
                  />
                )}
                {dedicationToYou && (
                  <AppMediaIconCell
                    href={`/starsavior/arcana#${dedicationToYou.slug}`}
                    name={dedicationToYou.name}
                    imageUrl={dedicationToYou.imageUrl}
                    rarity="SSR"
                    topLeftIconUrl={dedicationToYou.staticData?.statTagIconUrl}
                    badgeText="SSR"
                  />
                )}
              </div>
            </div>

            {/* Bunnygirl Claire (Concluded Dec 24 JST) */}
            <div className="p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                <Link prefetch={false}
                  href="/starsavior/characters/bunny-claire"
                  className="text-[14px] font-extrabold text-[#60a5fa] hover:underline"
                >
                  Bunnygirl Claire Pickup Gacha
                </Link>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-slate-700/60 border border-slate-500/40 px-2 py-0.5 text-[11px] font-bold text-slate-200">
                    Concluded 2026/12/24 04:00 JST
                  </span>
                  <span className="rounded bg-slate-800/80 border border-slate-600/50 px-2 py-0.5 text-[10.5px] font-extrabold uppercase text-slate-300">
                    ENDED
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {bunnyClaire && (
                  <AppMediaIconCell
                    href={`/starsavior/characters/${bunnyClaire.slug}`}
                    name={bunnyClaire.name}
                    imageUrl={bunnyClaire.imageUrl}
                    rarity="SSR"
                    topLeftIconUrl={bunnyClaire.staticData?.attributeIconUrl}
                    topRightIconUrl={bunnyClaire.staticData?.classIconUrl}
                  />
                )}
                {perfectBunnyGirl && (
                  <AppMediaIconCell
                    href={`/starsavior/arcana#${perfectBunnyGirl.slug}`}
                    name={perfectBunnyGirl.name}
                    imageUrl={perfectBunnyGirl.imageUrl}
                    rarity="SSR"
                    topLeftIconUrl={perfectBunnyGirl.staticData?.statTagIconUrl}
                    badgeText="SSR"
                  />
                )}
              </div>
            </div>
            {/* 1st Anniv: Witch of Favoritism Gacha (Concluded Dec 4 JST) */}
            <div className="p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                <Link prefetch={false}
                  href="/starsavior/guides/1st-anniversary-gacha"
                  className="text-[14px] font-extrabold text-[#60a5fa] hover:underline"
                >
                  Witch of Favoritism Pickup Gacha
                </Link>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-slate-700/60 border border-slate-500/40 px-2 py-0.5 text-[11px] font-bold text-slate-200">
                    Concluded 2026/12/04 04:00 JST
                  </span>
                  <span className="rounded bg-slate-800/80 border border-slate-600/50 px-2 py-0.5 text-[10.5px] font-extrabold uppercase text-slate-300">
                    ENDED
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {witchOfFavoritism && (
                  <AppMediaIconCell
                    href={`/starsavior/characters/${witchOfFavoritism.slug}`}
                    name={witchOfFavoritism.name}
                    imageUrl={witchOfFavoritism.imageUrl}
                    rarity="SSR"
                    topLeftIconUrl={witchOfFavoritism.staticData?.attributeIconUrl}
                    topRightIconUrl={witchOfFavoritism.staticData?.classIconUrl}
                  />
                )}
                {fadedDream && (
                  <AppMediaIconCell
                    href={`/starsavior/arcana#${fadedDream.slug}`}
                    name={fadedDream.name}
                    imageUrl={fadedDream.imageUrl}
                    rarity="SSR"
                    topLeftIconUrl={fadedDream.staticData?.statTagIconUrl}
                    badgeText="SSR"
                  />
                )}
              </div>
            </div>

            {/* 1st Anniv: Guile Gacha (Concluded Dec 4 JST) */}
            <div className="p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                <Link prefetch={false}
                  href="/starsavior/guides/1st-anniversary-gacha"
                  className="text-[14px] font-extrabold text-[#60a5fa] hover:underline"
                >
                  Guile Pickup Gacha
                </Link>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-slate-700/60 border border-slate-500/40 px-2 py-0.5 text-[11px] font-bold text-slate-200">
                    Concluded 2026/12/04 04:00 JST
                  </span>
                  <span className="rounded bg-slate-800/80 border border-slate-600/50 px-2 py-0.5 text-[10.5px] font-extrabold uppercase text-slate-300">
                    ENDED
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {guile && (
                  <AppMediaIconCell
                    href={`/starsavior/characters/${guile.slug}`}
                    name={guile.name}
                    imageUrl={guile.imageUrl}
                    rarity="SSR"
                    topLeftIconUrl={guile.staticData?.attributeIconUrl}
                    topRightIconUrl={guile.staticData?.classIconUrl}
                  />
                )}
                {endlessDance && (
                  <AppMediaIconCell
                    href={`/starsavior/arcana#${endlessDance.slug}`}
                    name={endlessDance.name}
                    imageUrl={endlessDance.imageUrl}
                    rarity="SSR"
                    topLeftIconUrl={endlessDance.staticData?.statTagIconUrl}
                    badgeText="SSR"
                  />
                )}
              </div>
            </div>

            {/* Nov 19 Rerun: Bunnygirl Scarlet Pickup Gacha (Concluded Dec 3 JST) */}
            <div className="p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                <Link prefetch={false}
                  href="/starsavior/guides/which-gacha-to-pull"
                  className="text-[14px] font-extrabold text-[#60a5fa] hover:underline"
                >
                  Bunnygirl Scarlet Pickup Gacha (Rerun)
                </Link>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-slate-700/60 border border-slate-500/40 px-2 py-0.5 text-[11px] font-bold text-slate-200">
                    Concluded 2026/12/03 04:00 JST
                  </span>
                  <span className="rounded bg-slate-800/80 border border-slate-600/50 px-2 py-0.5 text-[10.5px] font-extrabold uppercase text-slate-300">
                    ENDED
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {bunnyScarlet && (
                  <AppMediaIconCell
                    href={`/starsavior/characters/${bunnyScarlet.slug}`}
                    name={bunnyScarlet.name}
                    imageUrl={bunnyScarlet.imageUrl}
                    rarity="SSR"
                    topLeftIconUrl={bunnyScarlet.staticData?.attributeIconUrl}
                    topRightIconUrl={bunnyScarlet.staticData?.classIconUrl}
                  />
                )}
                {boldBunnyGirl && (
                  <AppMediaIconCell
                    href={`/starsavior/arcana#${boldBunnyGirl.slug}`}
                    name={boldBunnyGirl.name}
                    imageUrl={boldBunnyGirl.imageUrl}
                    rarity="SSR"
                    topLeftIconUrl={boldBunnyGirl.staticData?.statTagIconUrl}
                    badgeText="SSR"
                  />
                )}
              </div>
            </div>

            {/* Frey: Noble Princess Gacha (Concluded Nov 19 JST) */}
            <div className="p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                <Link prefetch={false}
                  href="/starsavior/guides/which-gacha-to-pull"
                  className="text-[14px] font-extrabold text-[#60a5fa] hover:underline"
                >
                  Frey: Noble Princess Gacha
                </Link>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-slate-700/60 border border-slate-500/40 px-2 py-0.5 text-[11px] font-bold text-slate-200">
                    Concluded 2026/11/19 04:00 JST
                  </span>
                  <span className="rounded bg-slate-800/80 border border-slate-600/50 px-2 py-0.5 text-[10.5px] font-extrabold uppercase text-slate-300">
                    ENDED
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {bunnyFrey && (
                  <AppMediaIconCell
                    href={`/starsavior/characters/${bunnyFrey.slug}`}
                    name={bunnyFrey.name}
                    imageUrl={bunnyFrey.imageUrl}
                    rarity="SSR"
                    topLeftIconUrl={bunnyFrey.staticData?.attributeIconUrl}
                    topRightIconUrl={bunnyFrey.staticData?.classIconUrl}
                  />
                )}
                {masterpiece && (
                  <AppMediaIconCell
                    href={`/starsavior/arcana#${masterpiece.slug}`}
                    name={masterpiece.name}
                    imageUrl={masterpiece.imageUrl}
                    rarity="SSR"
                    topLeftIconUrl={masterpiece.staticData?.statTagIconUrl}
                    badgeText="SSR"
                  />
                )}
              </div>
            </div>

            {/* Maid Ceres Gacha (Concluded Nov 13 JST) */}
            <div className="p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                <Link prefetch={false}
                  href="/starsavior/guides/maid-ceres-gacha"
                  className="text-[14px] font-extrabold text-[#60a5fa] hover:underline"
                >
                  Maid Ceres Pickup Gacha
                </Link>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-slate-700/60 border border-slate-500/40 px-2 py-0.5 text-[11px] font-bold text-slate-200">
                    Concluded 2026/11/13 04:00 JST
                  </span>
                  <span className="rounded bg-slate-800/80 border border-slate-600/50 px-2 py-0.5 text-[10.5px] font-extrabold uppercase text-slate-300">
                    ENDED
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {maidCeres && (
                  <AppMediaIconCell
                    href={`/starsavior/characters/${maidCeres.slug}`}
                    name={maidCeres.name}
                    imageUrl={maidCeres.imageUrl}
                    rarity="SSR"
                    topLeftIconUrl={maidCeres.staticData?.attributeIconUrl}
                    topRightIconUrl={maidCeres.staticData?.classIconUrl}
                  />
                )}
                {gruelingOrdeal && (
                  <AppMediaIconCell
                    href={`/starsavior/arcana#${gruelingOrdeal.slug}`}
                    name={gruelingOrdeal.name}
                    imageUrl={gruelingOrdeal.imageUrl}
                    rarity="SSR"
                    topLeftIconUrl={gruelingOrdeal.staticData?.statTagIconUrl}
                    badgeText="SSR"
                  />
                )}
              </div>
            </div>
          </div>
        </details>

        <AppMediaH3>Related Gacha Articles</AppMediaH3>

        <AppMediaGraphicButtonGrid
          headerLabel="Gacha Related Links"
          items={[
            {
              href: '/starsavior/guides/gacha-rates',
              label: 'Gacha Rates & Pity Ceiling',
              bannerSrc: '/banners/starsavior/buttons/btn_015.webp',
            },
            {
              href: '/starsavior/guides/gacha-animations',
              label: 'Gacha Animations Summary',
              bannerSrc: '/banners/starsavior/buttons/btn_016.webp',
            },
            {
              href: '/starsavior/guides/friendship-gacha',
              label: 'Friendship Gacha',
              bannerSrc: '/banners/starsavior/buttons/btn_017.webp',
            },
            {
              href: '/starsavior/guides/custom-observation',
              label: 'Custom Observation',
              bannerSrc: '/banners/starsavior/buttons/btn_018.webp',
            },
          ]}
        />
      </section>

      {/* =====================================================================
       * SECTION 5: EVENTS & LOGIN BONUS (h2_019_events.webp + icon_022..026)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3.5">
        <AppMediaBannerH2
          id="events-section"
          bannerSrc="/banners/starsavior/h2/h2_019_events.webp"
          bannerAlt="Star Savior Events"
        >
          Star Savior Events
        </AppMediaBannerH2>

        <AppMediaH3>Active Events</AppMediaH3>

        <div className="overflow-x-auto rounded border border-[#28354e] bg-[#0f1626]">
          <table className="w-full border-collapse text-[12.5px] sm:text-[13.5px]">
            <thead>
              <tr className="border-b border-[#28354e] bg-[#162136] text-[#dbeafe] font-extrabold">
                <th className="w-1/2 border-r border-[#28354e] px-3 py-2 text-center">Event</th>
                <th className="w-1/2 px-3 py-2 text-center">Active Period</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#28354e]">
              <tr>
                <td className="border-r border-[#28354e] p-2.5 text-center">
                  <Link prefetch={false} href="/starsavior/characters/sera" className="group inline-block space-y-1">
                    <span className="inline-block rounded bg-emerald-500/20 border border-emerald-400/40 px-2 py-0.5 text-[11px] font-extrabold text-emerald-300">
                      LIVE · CAFE STREGA
                    </span>
                    <span className="block text-[13.5px] font-bold text-[#38bdf8] group-hover:underline">
                      The Strega: La Vista Occulta (Story &amp; Assault Event)
                    </span>
                    <span className="block text-[12px] text-[#c8d4e6]">
                      Battle → Candle Square → Event · Paired with Sera &amp; &quot;Aah... My Mistake?&quot;
                    </span>
                  </Link>
                </td>
                <td className="p-2.5 text-center align-middle text-[#e2e8f0] font-semibold">
                  <div className="flex flex-col items-center gap-1.5">
                    <span>Dec 31, 2026 – Jan 22, 2027 04:00 JST</span>
                    <LiveJstCountdown targetIso="2027-01-22T04:00:00+09:00" prefix="Ends in" />
                  </div>
                </td>
              </tr>
              <tr>
                <td className="border-r border-[#28354e] p-2.5 text-center">
                  <Link prefetch={false} href="/starsavior/guides/promo-codes" className="group inline-block space-y-1">
                    <span className="inline-block rounded bg-amber-500/20 border border-amber-400/40 px-2 py-0.5 text-[11px] font-extrabold text-amber-200">
                      ACTIVE COUPON
                    </span>
                    <span className="block text-[13.5px] font-bold text-[#60a5fa] group-hover:underline">
                      Code: 26THXCAPTAIN1ST (1,120 Gems + 300 Coins)
                    </span>
                    <span className="block text-[12px] text-[#c8d4e6]">
                      Redeem via Account Settings → Enter Coupon
                    </span>
                  </Link>
                </td>
                <td className="p-2.5 text-center align-middle text-[#e2e8f0] font-semibold">
                  <div className="flex flex-col items-center gap-1.5">
                    <span>Active Until Jan 13, 2027 (14:59 UTC)</span>
                    <LiveJstCountdown targetIso="2027-01-13T14:59:00Z" prefix="Ends in" />
                  </div>
                </td>
              </tr>
              <tr>
                <td className="border-r border-[#28354e] p-2.5 text-center">
                  <Link prefetch={false} href="/starsavior/guides/cosmo-gate" className="group inline-block space-y-1">
                    <span className="inline-block rounded bg-sky-500/20 border border-sky-400/40 px-2 py-0.5 text-[11px] font-extrabold text-sky-300">
                      SEASON P10 · LIVE
                    </span>
                    <span className="block text-[13.5px] font-bold text-[#60a5fa] group-hover:underline">
                      Cosmo Gate Season P10 Boss Guide
                    </span>
                    <span className="block text-[12px] text-[#c8d4e6]">
                      Bosses: Alpha · Orberos · Tilia (Dec 17 Update)
                    </span>
                  </Link>
                </td>
                <td className="p-2.5 text-center align-middle text-[#e2e8f0] font-semibold">
                  <div className="flex flex-col items-center gap-1.5">
                    <span>Active Season</span>
                    <span className="text-[11.5px] text-slate-400">Sector 50 · Corridor 650 Live</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <details className="overflow-hidden rounded border border-[#243049] bg-[#0c1220]">
          <summary className="cursor-pointer select-none px-3.5 py-2.5 text-[12.5px] font-extrabold text-[#9fb3d1] hover:text-white flex items-center justify-between gap-2">
            <span>Recently Concluded Events &amp; Login Bonuses (Archive)</span>
            <span className="rounded bg-slate-800/80 border border-slate-600/50 px-2 py-0.5 text-[10.5px] font-extrabold uppercase text-slate-300">
              CONCLUDED NOV 13
            </span>
          </summary>
          <div className="border-t border-[#243049] p-3 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#28354e] bg-[#0f1626] p-2.5">
              <span className="text-[13.5px] font-bold text-[#dbeafe]">
                Valentine Revival Event (Ended Archive)
              </span>
              <span className="text-[12px] text-slate-300">Concluded 2026/11/13 03:59 JST</span>
            </div>
            <div className="overflow-x-auto rounded border border-[#28354e] bg-[#0f1626]">
              <table className="w-full border-collapse text-[12.5px] sm:text-[13px]">
                <thead>
                  <tr className="border-b border-[#28354e] bg-[#162136] text-[#dbeafe] font-extrabold">
                    <th className="w-24 border-r border-[#28354e] px-3 py-1.5 text-center">Day</th>
                    <th className="px-3 py-1.5 text-left">Past Login Bonus Reward (Ended Nov 13)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#243049]">
                  {[
                    { day: 'Day 1', icon: '/banners/starsavior/icons/icon_022.webp', item: 'Cafe Invitation Ticket ×10' },
                    { day: 'Day 2', icon: '/banners/starsavior/icons/icon_023.webp', item: 'Moonlight Water ×30,000' },
                    { day: 'Day 3', icon: '/banners/starsavior/icons/icon_024.webp', item: 'Polaris Support Box ×3' },
                    { day: 'Day 4', icon: '/banners/starsavior/icons/icon_025.webp', item: 'Standard Observation Ticket Envelope ×3' },
                    { day: 'Day 5', icon: '/banners/starsavior/icons/icon_026.webp', item: 'Cosmic Cube ×1' },
                  ].map((r) => (
                    <tr key={r.day}>
                      <td className="border-r border-[#243049] px-3 py-1.5 text-center font-bold text-[#93c5fd]">
                        {r.day}
                      </td>
                      <td className="px-3 py-1.5">
                        <div className="flex items-center gap-2 font-semibold text-[#e2e8f0]">
                          <img src={r.icon} alt={r.item} width={26} height={26} className="h-6 w-6 rounded object-contain" loading="lazy" decoding="async" />
                          <span>{r.item}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </details>
      </section>

      {/* =====================================================================
       * SECTION 6: RESCUE JOURNEY (h2_027_rescue-journey.webp + btn_028..033)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3.5">
        <AppMediaBannerH2
          id="rescue-journey"
          bannerSrc="/banners/starsavior/h2/h2_027_rescue-journey.webp"
          bannerAlt="Star Savior Rescue Journey Strategy"
        >
          Star Savior Rescue Journey Strategy
        </AppMediaBannerH2>

        <AppMediaGraphicButtonGrid
          items={[
            {
              href: '/starsavior/guides/rescue-journey-normal',
              label: 'Rescue Journey Normal Guide',
              bannerSrc: '/banners/starsavior/buttons/btn_028.webp',
            },
            {
              href: '/starsavior/guides/rescue-journey-hard',
              label: 'Rescue Journey Hard Guide',
              bannerSrc: '/banners/starsavior/buttons/btn_029.webp',
            },
            {
              href: '/starsavior/guides/blessing-farming',
              label: 'Blessing Farming',
              bannerSrc: '/banners/starsavior/buttons/btn_030.webp',
            },
            {
              href: '/starsavior/guides/shared-events',
              label: 'Rescue Journey Shared Events',
              bannerSrc: '/banners/starsavior/buttons/btn_031.webp',
            },
            {
              href: '/starsavior/guides/rescue-journey-tips',
              label: 'When You Cannot Clear',
              bannerSrc: '/banners/starsavior/buttons/btn_033.webp',
            },
          ]}
          footerLinks={[
            { href: '/starsavior/guides/event-choice-checker', label: 'Event Choice Checker' },
          ]}
        />
      </section>

      {/* =====================================================================
       * SECTION 7: OPERATIONS WALKTHROUGH (Consolidated Operations Hub)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3.5">
        <AppMediaBannerH2
          id="operations-section"
          bannerSrc="/banners/starsavior/h2/h2_034_operations.webp"
          bannerAlt="Star Savior Operations Walkthrough"
        >
          Star Savior Operations Walkthrough
        </AppMediaBannerH2>

        <AppMediaGraphicButtonGrid
          items={[
            {
              href: '/starsavior/guides/operations-summary',
              label: 'Operations Progression & Unlocks',
              bannerSrc: '/banners/starsavior/buttons/btn_035.webp',
            },
            {
              href: '/starsavior/guides/break-skills',
              label: 'Boss Toughness & Break Skills',
              bannerSrc: '/banners/starsavior/buttons/btn_036.webp',
            },
            {
              href: '/starsavior/guides/flashpoint',
              label: 'Flashpoint Combat Stages',
              bannerSrc: '/banners/starsavior/buttons/btn_037.webp',
            },
          ]}
          footerLinks={[
            {
              href: '/starsavior/guides/operations-summary',
              label: 'Operations Walkthrough Summary & Unlocked Features List',
            },
          ]}
        />
      </section>

      {/* =====================================================================
       * SECTION 8: CUBE PALACE (Consolidated Bosses & Cheat Codes)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3.5">
        <AppMediaBannerH2
          id="cube-palace"
          bannerSrc="/banners/starsavior/h2/h2_038_cube-palace.webp"
          bannerAlt="Star Savior Cube Palace Strategy"
        >
          Star Savior Cube Palace Strategy
        </AppMediaBannerH2>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded border border-[#28354e] bg-[#0f1626] p-3.5">
          <div className="space-y-1 text-[13px] text-[#cbd5e1]">
            <div className="font-extrabold text-white">Complete Cube Palace Route &amp; Protocol Codes (Steps 1–5 + Extra 6–8)</div>
            <p className="text-[12.5px] text-[#9fb3d1]">Includes Interface, Kernel, Assembler, Firmware, Mechanics, Linker, Bootloader &amp; Register boss clears.</p>
          </div>
          <Link
            prefetch={false}
            href="/starsavior/guides/cube-palace"
            className="shrink-0 rounded bg-[#2563eb] hover:bg-[#1d4ed8] px-3.5 py-2 text-[12.5px] font-extrabold text-white text-center transition-colors"
          >
            Open Cube Palace Guide →
          </Link>
        </div>
      </section>

      {/* =====================================================================
       * SECTION 9: RECOMMENDED STRATEGY GUIDES
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3.5">
        <AppMediaBannerH2
          id="recommended-guides"
          bannerSrc="/banners/starsavior/h2/h2_047_strategy-guides.webp"
          bannerAlt="Star Savior Recommended Strategy Guides"
        >
          Star Savior Recommended Strategy Guides
        </AppMediaBannerH2>

        <AppMediaGraphicButtonGrid
          items={[
            {
              href: '/starsavior/guides/party-formations',
              label: 'Strongest Party Formations',
              bannerSrc: '/banners/starsavior/buttons/btn_048.webp',
            },
            {
              href: '/starsavior/guides/blessing-farming',
              label: 'Blessing Farming & Stat Decks',
              bannerSrc: '/banners/starsavior/buttons/btn_049.webp',
            },
            {
              href: '/starsavior/guides/quasar-cores',
              label: 'Recommended Quasar Cores',
              bannerSrc: '/banners/starsavior/buttons/btn_050.webp',
            },
            {
              href: '/starsavior/guides/pulsar-cores',
              label: 'Recommended Pulsar Cores',
              bannerSrc: '/banners/starsavior/buttons/btn_051.webp',
            },
            {
              href: '/starsavior/guides/break-skills',
              label: 'Recommended Break Skills',
              bannerSrc: '/banners/starsavior/buttons/btn_052.webp',
            },
            {
              href: '/starsavior/guides/flashpoint',
              label: 'Flashpoint Walkthrough',
              bannerSrc: '/banners/starsavior/buttons/btn_053.webp',
            },
            {
              href: '/starsavior/guides/cube-palace',
              label: 'Cube Palace Walkthrough',
              bannerSrc: '/banners/starsavior/buttons/btn_054.webp',
            },
            {
              href: '/starsavior/guides/sr-characters',
              label: 'Recommended SR Characters',
              bannerSrc: '/banners/starsavior/buttons/btn_055.webp',
            },
            {
              href: '/starsavior/guides/sr-awakening',
              label: 'Recommended SR Awakening',
              bannerSrc: '/banners/starsavior/buttons/btn_056.webp',
            },
            {
              href: '/starsavior/guides/precision-crafting',
              label: 'Precision Crafting',
              bannerSrc: '/banners/starsavior/buttons/btn_057.webp',
            },
            {
              href: '/starsavior/guides/apocalypse-shop',
              label: 'Apocalypse Shop',
              bannerSrc: '/banners/starsavior/buttons/btn_058.webp',
            },
            {
              href: '/starsavior/guides/gacha-rates',
              label: 'Gacha Rates & 200 Mileage',
              bannerSrc: '/banners/starsavior/buttons/btn_059.webp',
            },
            {
              href: '/starsavior/guides/promo-codes',
              label: 'Coupon Codes List',
              bannerSrc: '/banners/starsavior/buttons/btn_060.webp',
            },
            {
              href: '/starsavior/guides/patch-notes',
              label: 'Maintenance & Update Info',
              bannerSrc: '/banners/starsavior/buttons/btn_061.webp',
            },
          ]}
        />
      </section>

      {/* =====================================================================
       * SECTION 10: MECHANICS VERIFICATION (h2_062_mechanics.webp + btn_063..068)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3.5">
        <AppMediaBannerH2
          id="mechanics-verification"
          bannerSrc="/banners/starsavior/h2/h2_062_mechanics.webp"
          bannerAlt="Star Savior Mechanics Verification & Analysis"
        >
          Star Savior Effect Verification & Combat Mechanics
        </AppMediaBannerH2>

        <AppMediaGraphicButtonGrid
          items={[
            {
              href: '/starsavior/guides/cross-attack',
              label: 'Cross Attack',
              bannerSrc: '/banners/starsavior/buttons/btn_063.webp',
            },
            {
              href: '/starsavior/guides/revenge-attack',
              label: 'Revenge Attack',
              bannerSrc: '/banners/starsavior/buttons/btn_064.webp',
            },
            {
              href: '/starsavior/guides/evade',
              label: 'Evade',
              bannerSrc: '/banners/starsavior/buttons/btn_065.webp',
            },
            {
              href: '/starsavior/guides/defend-forward',
              label: 'Defend Forward',
              bannerSrc: '/banners/starsavior/buttons/btn_066.webp',
            },
            {
              href: '/starsavior/guides/armor-break',
              label: 'Armor Break',
              bannerSrc: '/banners/starsavior/buttons/btn_067.webp',
            },
            {
              href: '/starsavior/guides/hp-recovery',
              label: 'HP Recovery Verification',
              bannerSrc: '/banners/starsavior/buttons/btn_068.webp',
            },
          ]}
        />
      </section>

      {/* =====================================================================
       * SECTION 11: BEGINNER & EARLY GAME (h2_069_beginner-guide.webp + 25 Buttons)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3.5">
        <AppMediaBannerH2
          id="beginner-guides"
          bannerSrc="/banners/starsavior/h2/h2_069_beginner-guide.webp"
          bannerAlt="Star Savior Beginner & Early-Game Guides"
        >
          Star Savior Beginner & Early-Game Strategy
        </AppMediaBannerH2>

        <AppMediaH3>Core Progression &amp; Combat Mechanics</AppMediaH3>
        <AppMediaGraphicButtonGrid
          items={[
            {
              href: '/starsavior/reroll',
              label: '10-Min Fast Reroll Guide',
              bannerSrc: '/banners/starsavior/buttons/btn_071.webp',
            },
            {
              href: '/starsavior/guides/rescue-journey-hard',
              label: 'Rescue Journey Hard Guide',
              bannerSrc: '/banners/starsavior/buttons/btn_032.webp',
            },
            {
              href: '/starsavior/guides/rescue-journey-tips',
              label: 'Building High-Rank Archives',
              bannerSrc: '/banners/starsavior/buttons/btn_033.webp',
            },
            {
              href: '/starsavior/guides/cross-attack',
              label: 'Cross Attack Synergy Guide',
              bannerSrc: '/banners/starsavior/buttons/btn_076.webp',
            },
            {
              href: '/starsavior/guides/revenge-attack',
              label: 'Revenge Attack Mechanics',
              bannerSrc: '/banners/starsavior/buttons/btn_077.webp',
            },
            {
              href: '/starsavior/guides/armor-break',
              label: 'Armor Break & Toughness',
              bannerSrc: '/banners/starsavior/buttons/btn_078.webp',
            },
            {
              href: '/starsavior/guides/evade',
              label: 'Evade & Dodge Tanking',
              bannerSrc: '/banners/starsavior/buttons/btn_079.webp',
            },
            {
              href: '/starsavior/guides/defend-forward',
              label: 'Frontline Defend & Guard',
              bannerSrc: '/banners/starsavior/buttons/btn_080.webp',
            },
            {
              href: '/starsavior/guides/hp-recovery',
              label: 'HP Recovery & Sustain Tips',
              bannerSrc: '/banners/starsavior/buttons/btn_081.webp',
            },
            {
              href: '/starsavior/guides/sr-arcana',
              label: 'Best Budget SR Arcana',
              bannerSrc: '/banners/starsavior/buttons/btn_082.webp',
            },
          ]}
        />
      </section>

      {/* =====================================================================
       * SECTION 12: CHARACTERS (h2_093_characters.webp + icon_094..104 + 59 Units)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-4">
        <AppMediaBannerH2
          id="characters-section"
          bannerSrc="/banners/starsavior/h2/h2_093_characters.webp"
          bannerAlt="Star Savior Characters"
          badge={`${characters.length} SAVIORS`}
        >
          Star Savior Characters
        </AppMediaBannerH2>

        <div className="overflow-x-auto rounded border border-[#28354e] bg-[#0f1626]">
          <table className="w-full border-collapse text-[13.5px]">
            <tbody className="divide-y divide-[#243049]">
              <tr>
                <th className="w-32 bg-[#162136] px-3 py-2.5 text-center font-extrabold text-[#dbeafe] border-r border-[#28354e]">
                  Rarity / Pool
                </th>
                <td className="p-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link prefetch={false} href="/starsavior/characters" className="rounded bg-[#1e293b] hover:bg-[#2563eb] px-2.5 py-1 font-bold text-white">
                      Character List ({characters.length})
                    </Link>
                    <Link prefetch={false} href="/starsavior/characters" className="rounded bg-[#1e293b] hover:bg-[#2563eb] px-2.5 py-1 font-bold text-[#fbbf24]">
                      SSR ({ssrChars.length})
                    </Link>
                    <Link prefetch={false} href="/starsavior/characters" className="rounded bg-[#1e293b] hover:bg-[#2563eb] px-2.5 py-1 font-bold text-[#d8b4fe]">
                      SR ({srChars.length})
                    </Link>
                    <Link prefetch={false} href="/starsavior/characters" className="rounded bg-[#1e293b] hover:bg-[#2563eb] px-2.5 py-1 font-bold text-[#93c5fd]">
                      Limited
                    </Link>
                    <Link prefetch={false} href="/starsavior/characters" className="rounded bg-[#1e293b] hover:bg-[#2563eb] px-2.5 py-1 font-bold text-[#e8eff8]">
                      Standard
                    </Link>
                  </div>
                </td>
              </tr>
              <tr>
                <th className="bg-[#162136] px-3 py-2.5 text-center font-extrabold text-[#dbeafe] border-r border-[#28354e]">
                  Attributes
                </th>
                <td className="p-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { label: 'Sun', icon: '/banners/starsavior/icons/icon_094.webp' },
                      { label: 'Star', icon: '/banners/starsavior/icons/icon_095.webp' },
                      { label: 'Moon', icon: '/banners/starsavior/icons/icon_096.webp' },
                      { label: 'Order', icon: '/banners/starsavior/icons/icon_097.webp' },
                      { label: 'Chaos', icon: '/banners/starsavior/icons/icon_098.webp' },
                    ].map((attr) => (
                      <Link prefetch={false}
                        key={attr.label}
                        href="/starsavior/characters"
                        className="inline-flex items-center gap-1.5 rounded bg-[#161f33] hover:bg-[#1e293b] border border-[#263452] px-2.5 py-1 font-bold text-[#e2e8f0]"
                      >
                        <img src={attr.icon} alt={attr.label} width={20} height={20} className="h-5 w-5 object-contain" loading="lazy" decoding="async" />
                        <span>{attr.label}</span>
                      </Link>
                    ))}
                  </div>
                </td>
              </tr>
              <tr>
                <th className="bg-[#162136] px-3 py-2.5 text-center font-extrabold text-[#dbeafe] border-r border-[#28354e]">
                  Classes
                </th>
                <td className="p-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { label: 'Defender', icon: '/banners/starsavior/icons/icon_099.webp' },
                      { label: 'Striker', icon: '/banners/starsavior/icons/icon_100.webp' },
                      { label: 'Ranger', icon: '/banners/starsavior/icons/icon_101.webp' },
                      { label: 'Caster', icon: '/banners/starsavior/icons/icon_102.webp' },
                      { label: 'Assassin', icon: '/banners/starsavior/icons/icon_103.webp' },
                      { label: 'Supporter', icon: '/banners/starsavior/icons/icon_104.webp' },
                    ].map((cls) => (
                      <Link prefetch={false}
                        key={cls.label}
                        href="/starsavior/characters"
                        className="inline-flex items-center gap-1.5 rounded bg-[#161f33] hover:bg-[#1e293b] border border-[#263452] px-2.5 py-1 font-bold text-[#e2e8f0]"
                      >
                        <img src={cls.icon} alt={cls.label} width={20} height={20} className="h-5 w-5 object-contain" loading="lazy" decoding="async" />
                        <span>{cls.label}</span>
                      </Link>
                    ))}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <AppMediaH3>Featured Top Meta Saviors (SSS &amp; SS — {featuredMetaChars.length})</AppMediaH3>
        <div className="flex flex-wrap gap-2.5 pt-1">
          {featuredMetaChars.map((c) => (
            <AppMediaIconCell
              key={c.slug}
              href={`/starsavior/characters/${c.slug}`}
              name={c.name}
              imageUrl={c.imageUrl}
              rarity="SSR"
              topLeftIconUrl={c.staticData?.attributeIconUrl}
              topRightIconUrl={c.staticData?.classIconUrl}
              size="md"
            />
          ))}
        </div>

        <div className="pt-1">
          <Link
            prefetch={false}
            href="/starsavior/characters"
            className="inline-flex items-center gap-2 rounded bg-[#2563eb] hover:bg-[#1d4ed8] px-4 py-2 text-[13px] font-extrabold text-white transition-colors"
          >
            Browse Full {characters.length} Characters Directory ({ssrChars.length} SSR · {srChars.length} SR) →
          </Link>
        </div>
      </section>

      {/* =====================================================================
       * SECTION 13: ARCANA (h2_105_arcana.webp + All 87 Arcana Cards)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-4">
        <AppMediaBannerH2
          id="arcana-section"
          bannerSrc="/banners/starsavior/h2/h2_105_arcana.webp"
          bannerAlt="Star Savior Arcana"
          badge={`${arcana.length} CARDS`}
        >
          Star Savior Arcana
        </AppMediaBannerH2>

        <div className="overflow-x-auto rounded border border-[#28354e] bg-[#0f1626]">
          <table className="w-full border-collapse text-[13.5px]">
            <tbody className="divide-y divide-[#243049]">
              <tr>
                <th className="w-32 bg-[#162136] px-3 py-2.5 text-center font-extrabold text-[#dbeafe] border-r border-[#28354e]">
                  By Rarity
                </th>
                <td className="p-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link prefetch={false} href="/starsavior/arcana" className="rounded bg-[#1e293b] hover:bg-[#2563eb] px-2.5 py-1 font-bold text-white">
                      Arcana List ({arcana.length})
                    </Link>
                    <Link prefetch={false} href="/starsavior/arcana" className="rounded bg-[#1e293b] hover:bg-[#2563eb] px-2.5 py-1 font-bold text-[#fbbf24]">
                      SSR ({ssrArcana.length})
                    </Link>
                    <Link prefetch={false} href="/starsavior/arcana" className="rounded bg-[#1e293b] hover:bg-[#2563eb] px-2.5 py-1 font-bold text-[#d8b4fe]">
                      SR ({srArcana.length})
                    </Link>
                    <Link prefetch={false} href="/starsavior/arcana" className="rounded bg-[#1e293b] hover:bg-[#2563eb] px-2.5 py-1 font-bold text-[#7dd3fc]">
                      R ({rArcana.length})
                    </Link>
                  </div>
                </td>
              </tr>
              <tr>
                <th className="bg-[#162136] px-3 py-2.5 text-center font-extrabold text-[#dbeafe] border-r border-[#28354e]">
                  By Stat Tag
                </th>
                <td className="p-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {['Power', 'Health', 'Endurance', 'Focus', 'Protect'].map((tag) => (
                      <Link prefetch={false}
                        key={tag}
                        href="/starsavior/arcana"
                        className="rounded bg-[#161f33] hover:bg-[#1e293b] border border-[#263452] px-2.5 py-1 font-bold text-[#e2e8f0]"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <AppMediaH3>Featured Meta SSR Arcana (SSS &amp; SS — {featuredMetaArcana.length})</AppMediaH3>
        <div className="flex flex-wrap gap-2.5 pt-1">
          {featuredMetaArcana.map((a) => (
            <AppMediaIconCell
              key={a.slug}
              href={`/starsavior/arcana#${a.slug}`}
              name={a.name}
              imageUrl={a.imageUrl}
              rarity="SSR"
              topLeftIconUrl={a.staticData?.statTagIconUrl}
              badgeText={a.staticData?.statTag}
              size="md"
            />
          ))}
        </div>

        <div className="pt-1">
          <Link
            prefetch={false}
            href="/starsavior/arcana"
            className="inline-flex items-center gap-2 rounded bg-[#2563eb] hover:bg-[#1d4ed8] px-4 py-2 text-[13px] font-extrabold text-white transition-colors"
          >
            Browse Complete {arcana.length} Arcana Encyclopedia ({ssrArcana.length} SSR · {srArcana.length} SR · {rArcana.length} R) →
          </Link>
        </div>
      </section>

      {/* =====================================================================
       * SECTION 14: DATABASE (h2_106_database.webp + btn_107..113)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3.5">
        <AppMediaBannerH2
          id="database-section"
          bannerSrc="/banners/starsavior/h2/h2_106_database.webp"
          bannerAlt="Star Savior Database"
        >
          Star Savior Database
        </AppMediaBannerH2>

        <AppMediaH3>Database</AppMediaH3>

        <AppMediaGraphicButtonGrid
          items={[
            {
              href: '/starsavior/characters',
              label: 'Character List',
              bannerSrc: '/banners/starsavior/buttons/btn_107.webp',
            },
            {
              href: '/starsavior/guides/character-stats-list',
              label: 'Character Stats List',
              bannerSrc: '/banners/starsavior/buttons/btn_108.webp',
            },
            {
              href: '/starsavior/arcana',
              label: 'Arcana List',
              bannerSrc: '/banners/starsavior/buttons/btn_109.webp',
            },
            {
              href: '/starsavior/tier-list',
              label: 'Character Tier List',
              bannerSrc: '/banners/starsavior/buttons/btn_110.webp',
            },
            {
              href: '/starsavior/guides/birthday-calendar',
              label: 'Birthday List',
              bannerSrc: '/banners/starsavior/buttons/btn_111.webp',
            },
            {
              href: '/starsavior/guides/voice-actors',
              label: 'Voice Actor List',
              bannerSrc: '/banners/starsavior/buttons/btn_112.webp',
            },
            {
              href: '/starsavior/reroll',
              label: 'Reroll Tier List',
              bannerSrc: '/banners/starsavior/buttons/btn_113.webp',
            },
          ]}
        />
      </section>

      {/* =====================================================================
       * SECTION 16: FAQ (h2_118_faq.webp + Exact 5 AppMedia Q&As)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3.5">
        <AppMediaBannerH2
          id="faq-section"
          bannerSrc="/banners/starsavior/h2/h2_118_faq.webp"
          bannerAlt="Star Savior Frequently Asked Questions"
        >
          Star Savior Frequently Asked Questions
        </AppMediaBannerH2>

        <div className="space-y-3">
          {[
            {
              q: 'What kind of game is Star Savior?',
              a: 'Star Savior is a content-packed Training RPG that fuses Training Simulation × Turn-Based Command Battles × Idle Progression mechanics.',
            },
            {
              q: 'Can I play Star Savior on PC?',
              a: 'Yes — Star Savior is playable on PC via the official Steam version with full cross-save account linking.',
            },
            {
              q: 'Can I change my name, and are duplicate names allowed?',
              a: 'Both changing your name and using duplicate Commander names are supported. Changing your name requires a dedicated item: your first name change is effectively free, while subsequent changes require purchasing the rename item with Starlight Gems, so frequent name changes are not recommended.',
            },
            {
              q: 'What should I exchange Observation Reports for?',
              a: 'Prioritize discounted sale items (such as Observation Tickets and enhancement materials) and Remnant Cores (required for SR Guardian Star Awakening & Engraving) first. Next in line is the Break Skill Support Plan, though raising Break Skill levels offers relatively modest returns—so if you are short on Observation Reports, you can safely hold off on it.',
            },
            {
              q: 'What should I do if I cannot clear Rescue Journey?',
              a: 'First, raise your Savior\'s Resonance Stage to boost starting Rescue Journey stats. Second, prepare parent Stellar Archives with strong Stat Blessings. Clearing Rescue Journey comes down to your overall evaluation rank, so select training options that keep your total rank as high as possible.',
            },
          ].map((item, idx) => (
            <div key={idx} className="overflow-hidden rounded border border-[#28354e] bg-[#0f1626]">
              <div className="border-b border-[#243049] bg-[#162136] px-3.5 py-2.5 text-[14.5px] font-extrabold text-[#f8fafc] flex items-center gap-2">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#2563eb] text-[12.5px] font-black text-white">
                  Q
                </span>
                <span>{item.q}</span>
              </div>
              <div className="px-3.5 py-3 text-[13.5px] leading-relaxed text-[#e8eff8] flex items-start gap-2">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#e86c58] text-[12.5px] font-black text-white mt-0.5">
                  A
                </span>
                <span>{item.a}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
       * SECTION 17: BASIC GAME INFO (h2_119_game-info.webp + Store Badges + 3 Showcases)
       * ===================================================================== */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-4">
        <AppMediaBannerH2
          id="basic-game-info"
          bannerSrc="/banners/starsavior/h2/h2_119_game-info.webp"
          bannerAlt="What is Star Savior? Basic Game Information"
        >
          What is Star Savior? Basic Game Information
        </AppMediaBannerH2>

        {/* Official Spec Table */}
        <div className="overflow-x-auto rounded border border-[#28354e] bg-[#0f1626]">
          <table className="w-full border-collapse text-[12.5px] sm:text-[13.5px]">
            <tbody className="divide-y divide-[#243049]">
              <tr>
                <th className="w-28 sm:w-36 bg-[#162136] px-2.5 sm:px-3.5 py-2 sm:py-2.5 text-left font-extrabold text-[#dbeafe] border-r border-[#28354e]">
                  Title
                </th>
                <td className="px-3.5 py-2.5 font-bold text-white">Star Savior</td>
              </tr>
              <tr>
                <th className="bg-[#162136] px-3.5 py-2.5 text-left font-extrabold text-[#dbeafe] border-r border-[#28354e]">
                  Genre
                </th>
                <td className="px-3.5 py-2.5 text-[#e2e8f0]">Training RPG</td>
              </tr>
              <tr>
                <th className="bg-[#162136] px-3.5 py-2.5 text-left font-extrabold text-[#dbeafe] border-r border-[#28354e]">
                  Price
                </th>
                <td className="px-3.5 py-2.5 text-[#e2e8f0]">Free-to-Play (Optional In-App Purchases)</td>
              </tr>
              <tr>
                <th className="bg-[#162136] px-3.5 py-2.5 text-left font-extrabold text-[#dbeafe] border-r border-[#28354e]">
                  Platforms
                </th>
                <td className="px-3.5 py-2.5 font-semibold text-[#93c5fd]">PC (Steam) / iOS / Android</td>
              </tr>
              <tr>
                <th className="bg-[#162136] px-3.5 py-2.5 text-left font-extrabold text-[#dbeafe] border-r border-[#28354e]">
                  Official Website
                </th>
                <td className="px-3.5 py-2.5">
                  <a
                    href="https://starsavior.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#60a5fa] hover:underline"
                  >
                    Star Savior Official Website ↗
                  </a>
                </td>
              </tr>
              <tr>
                <th className="bg-[#162136] px-3.5 py-2.5 text-left font-extrabold text-[#dbeafe] border-r border-[#28354e]">
                  Official X
                </th>
                <td className="px-3.5 py-2.5">
                  <a
                    href="https://x.com/StarSavior_JP"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#60a5fa] hover:underline"
                  >
                    Star Savior Official X (Twitter) ↗
                  </a>
                </td>
              </tr>
              <tr>
                <th className="bg-[#162136] px-3.5 py-2.5 text-left font-extrabold text-[#dbeafe] border-r border-[#28354e]">
                  Copyright
                </th>
                <td className="px-3.5 py-2.5 text-[12.5px] text-[#c8d4e6]">
                  © 2025 STUDIOBSIDE Co. Ltd All Rights Reserved.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Download Store Badges */}
        <div className="rounded border border-[#28354e] bg-[#0f1626] p-3.5 text-center space-y-2.5">
          <div className="text-[14.5px] font-extrabold text-[#f8fafc]">Download Star Savior Here!</div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://apps.apple.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <img
                src="/banners/starsavior/eyecatch/badge_appstore_en.webp"
                alt="Download on the App Store"
                width={180}
                height={54}
                className="h-12 w-auto object-contain"
                loading="lazy"
                decoding="async"
              />
            </a>
            <a
              href="https://play.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <img
                src="/banners/starsavior/eyecatch/badge_googleplay_en.webp"
                alt="Get it on Google Play"
                width={182}
                height={54}
                className="h-12 w-auto object-contain"
                loading="lazy"
                decoding="async"
              />
            </a>
          </div>
        </div>

        {/* 4 Official Feature Subsections + 3 Localized Showcase Banners */}
        <div className="space-y-4 text-[13.5px] leading-relaxed text-[#e8eff8]">
          <div className="space-y-2">
            <AppMediaH3>A Training RPG Adventure to Save Stars Losing Their Light</AppMediaH3>
            <p>
              <strong className="text-white">Star Savior</strong> is a Training RPG where you embark on an adventure to restore stars fading into darkness. Set in a rich universe blending fantasy, magic, and sci-fi, the story follows the Saviors who seek the legacy of the legendary Star Savior.
            </p>
          </div>

          <div className="space-y-2.5">
            <AppMediaH3>&quot;Rescue Journey&quot; With Maidens Bearing the Power of the Stars</AppMediaH3>
            <div className="overflow-hidden rounded border border-[#28354e] bg-[#0b101b]">
              <img
                src="/banners/starsavior/eyecatch/gameinfo_01.webp"
                alt="Star Savior Rescue Journey Showcase"
                width={600}
                height={338}
                className="mx-auto max-w-full w-auto h-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p>
              As the <strong className="text-white">Captain of the Rescue Corps</strong>, you guide star-blessed maidens—known as Saviors—on a journey to save the world, brought to life with expressive, high-quality anime 3D graphics.
            </p>
          </div>

          <div className="space-y-2.5">
            <AppMediaH3>Flashy Turn-Based Command Skill Battles</AppMediaH3>
            <div className="overflow-hidden rounded border border-[#28354e] bg-[#0b101b]">
              <img
                src="/banners/starsavior/eyecatch/gameinfo_02.webp"
                alt="Star Savior Turn-Based Skill Battle Showcase"
                width={600}
                height={338}
                className="mx-auto max-w-full w-auto h-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p>
              Combat unfolds in strategic turn-based command battles. Master each character&apos;s distinct skills, Toughness Break timing, and elemental attributes alongside dazzling 3D Ultimate cutscenes.
            </p>
          </div>

          <div className="space-y-2.5">
            <AppMediaH3>Character Training & Affinity Interactions</AppMediaH3>
            <div className="overflow-hidden rounded border border-[#28354e] bg-[#0b101b]">
              <img
                src="/banners/starsavior/eyecatch/gameinfo_03.webp"
                alt="Star Savior Character Training & Interaction Showcase"
                width={600}
                height={338}
                className="mx-auto max-w-full w-auto h-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p>
              Deep character raising and bond/affinity systems let you enjoy Training schedules, Rest outings, Cafe invitations, and HQ commissions alongside your favorite Saviors.
            </p>
          </div>
        </div>
      </section>

      <FaqAccordion items={STAR_SAVIOR_PORTAL_FAQS} />

      {/* Strategy Footer + Comments */}
      <AppMediaStrategyFooter characters={characters} />
    </div>
  );
}
