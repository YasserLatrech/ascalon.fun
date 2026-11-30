'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import type {
  HomePortalData,
  HomeRecommendedGame,
  HomeFeaturedArticle,
  HomeStrategyWiki,
} from '@/domain/schemas';
import {
  AppMediaH2,
  AppMediaH3,
} from '@/components/micro/AppMediaHeadings';
import {
  LiveJstCountdown,
  LiveJstWallClock,
  parseReleasedLaunchIso,
  parseUpcomingReleaseIso,
} from '@/components/micro/LiveJstCountdown';
import { GlobalOmniSearch } from '@/components/micro/GlobalOmniSearch';
import { AdsterraSlot } from '@/components/micro/AnalyticsAndAds';
import { AscalonMark } from '@/components/micro/AscalonMark';

const ARTICLE_SUMMARIES: Record<string, { category: string; summary: string; keyPoints: string[] }> = {
  '/banners/home/en_home_01.webp': {
    category: 'Fate/Grand Order · Campaign Guide',
    summary:
      'Complete breakdown of the Global 100 Million Downloads Breakthrough Campaign, including limited-time Master Missions, login bonuses, Saint Quartz rewards, and the fastest AP-efficient node farming routes to clear every milestone before the deadline.',
    keyPoints: [
      'Complete all 10 Limited-Time 100M DL Master Missions to earn Saint Quartz, Rare Prisms, and Fou cards.',
      'Half-AP Main Quest progression and 2x Great/Super Success rates during Servant & Craft Essence enhancement.',
      'Recommended low-AP Free Quests in Fuyuki and Orleans to finish trait-specific mission requirements in under 15 minutes.',
    ],
  },
  '/banners/home/en_home_02.webp': {
    category: 'Fate/Grand Order · SSR Ticket Priority',
    summary:
      'Tiered priority guide for the Free ★5 SSR Servant Exchange Ticket. Evaluates all eligible permanent and story-locked SSR Servants by farming utility, NP looping stability, and high-difficulty boss support value.',
    keyPoints: [
      'Top Meta Picks: Zhuge Liang (Lord El-Melloi II), Tamamo-no-Mae, and Vlad III (Berserker) for account-wide support and single-target scaling.',
      'Story-Locked Priority: Cu Chulainn (Alter), Medb, and Sitonai offer the highest value for Masters who rarely roll Story Summon.',
      'Fulfill the Ascension + Bond Level 3 permanent condition immediately using Ember stockpiles to permanently keep your exchanged SSR.',
    ],
  },
  '/banners/home/en_home_03.webp': {
    category: 'Fate/Grand Order · Gacha Banner Evaluation',
    summary:
      'Should you spend Saint Quartz on the Global 100M Downloads Commemorative Pickup Summon? Detailed banner value analysis comparing featured limited Servants against upcoming seasonal banners.',
    keyPoints: [
      'Prioritize Meta Supports first before rolling for additional AoE or Single-Target DPS copies.',
      'Check NP level breakpoints: NP1 suffices for utility supports, while primary loopers strongly benefit from NP2+.',
      'Save at least 900 Saint Quartz if targeting a guaranteed pity ceiling on upcoming seasonal banners.',
    ],
  },
  '/banners/home/en_home_04.webp': {
    category: 'Fate/Grand Order · Overall Tier List',
    summary:
      'Complete SSR & SR Servant Tier List evaluated across 90++ event farming nodes, multi-core looping setups, and Grail Front / Challenge Quest boss encounters.',
    keyPoints: [
      '50%+ NP Charge Supports remain at the pinnacle of the meta due to 6-slot Event Craft Essence farming requirements.',
      'Multi-core DPS Servants with party-wide attack/NP damage buffs outperform selfish single-core loopers in 90++ irregular nodes.',
      'Single-target Berserkers and Avengers dominate boss break-bar phases.',
    ],
  },
  '/banners/home/en_home_05.webp': {
    category: 'Fate/Grand Order · Event Walkthrough',
    summary:
      'Event schedule, participation requirements, and bonus Servant checklist for GUDAGUDA Punipuni Wars: The Worst Bomb Girl in History.',
    keyPoints: [
      'Participation Condition: Clear the prologue chapter "Beginning of After-Time" to unlock the event map.',
      'Level up GUDAGUDA series bonus Servants ahead of launch for +20% to +100% event damage and bond point bonuses.',
      'Prioritize Event Damage Craft Essences from the shop first to clear Raid and 90++ farming stages efficiently.',
    ],
  },
  '/banners/home/en_home_06.webp': {
    category: 'Sparklink Stars · Reroll Tier List',
    summary:
      'Complete Reroll Tier List for Sparklink Stars, ranking every starting SSR card by score multiplier, skill activation frequency, and deck-building versatility.',
    keyPoints: [
      'Target at least 2 SSR cards from the tutorial + launch reward pulls before binding your account.',
      'Score Boost + Combo Support SSR cards hold the longest shelf life across all music and training attributes.',
      'Avoid stopping on pure stamina-recovery SSRs, as high-difficulty scoring requires raw appeal multipliers.',
    ],
  },
  '/banners/home/en_home_07.webp': {
    category: 'Sparklink Stars · Fast Reroll Guide',
    summary:
      'Step-by-step fast reroll procedure for Sparklink Stars using the in-game tutorial skip and account data deletion menu to complete each cycle in under 3 minutes.',
    keyPoints: [
      'Cycle Time: ~2–3 minutes per reroll from the second run onward using Tutorial Skip.',
      'Claim all Pre-Registration Campaign gems from the Present Box before rolling the Pickup Banner.',
      'Do not delete and reinstall the app—use Title Screen -> Menu -> Delete User Data to bypass redownloading assets.',
    ],
  },
  '/banners/home/en_home_08.webp': {
    category: 'Sparklink Stars · Strongest Character Tier List',
    summary:
      'Comprehensive Strongest Card & Character Tier List for Sparklink Stars, evaluating center leader skills, attribute synergy, and live score output.',
    keyPoints: [
      'SS-Tier cards provide unconditional 120%+ attribute appeal boosts as center leaders.',
      'Pair matching attribute SSRs with SR sub-members that trigger skill activation rate buffs.',
      'Unlock card story nodes early to gain flat parameter bonuses across all three vocal/dance/visual stats.',
    ],
  },
  '/banners/home/en_home_09.webp': {
    category: 'Sparklink Stars · Account Linking Guide',
    summary:
      'How to link your Sparklink Stars account to coly ID and transfer save data safely across iOS, Android, and secondary devices.',
    keyPoints: [
      'Link your account via Menu -> Data Transfer -> Link with coly ID immediately after finishing your reroll.',
      'Paid currency remains platform-specific when transferring between iOS and Android devices.',
      'Keep a backup screenshot of your Player ID on the title screen in case of device loss.',
    ],
  },
  '/banners/home/en_home_10.webp': {
    category: 'Sparklink Stars · Gacha Animations & SSR Tells',
    summary:
      'All gacha summon animations, stage lighting color changes, and guaranteed SSR visual tells in Sparklink Stars.',
    keyPoints: [
      'Rainbow spotlight beam and gold-to-iridescent ticket upgrade guarantee at least one SSR card in the pull.',
      'Special character voice cut-ins during the summon sequence confirm a featured rate-up SSR.',
      'Fake-out upgrades can occur on the final 10th slot even if the initial stage lights appear blue or gold.',
    ],
  },
  '/banners/home/en_home_11.webp': {
    category: 'BLEACH Mirrors High · Reroll Tier List',
    summary:
      'Reroll Tier List and best starting SSR characters for BLEACH Mirrors High, ranked by AoE wave clear speed, boss break efficiency, and team passive buffs.',
    keyPoints: [
      'SS-Tier targets: Sosuke Aizen and Ichigo Kurosaki (Bankai) for unmatched AoE burst and boss pressure.',
      'Aim for 1 SS-Tier Main DPS + 1 S-Tier Support or Sub-DPS within your opening 30 pulls.',
      'Check attribute coverage so your starting trio is not blocked by single-attribute story bosses.',
    ],
  },
  '/banners/home/en_home_12.webp': {
    category: 'BLEACH Mirrors High · Fast Reroll Method',
    summary:
      'Fastest reroll method for BLEACH Mirrors High, comparing the Unlimited Redraw Gacha against limited Pickup Banner rerolling.',
    keyPoints: [
      'Use the Account Reset option inside Settings to skip tutorial combat on repeat attempts (~3 minutes per run).',
      'Roll the Limited Pickup Banner with your mailbox gems first, then use the Redraw Gacha to fill the missing role.',
      'Save your transfer code immediately once you secure a double-SSR opening roll.',
    ],
  },
  '/banners/home/en_home_13.webp': {
    category: 'BLEACH Mirrors High · Strongest Tier List',
    summary:
      'Endgame Strongest Character Tier List for BLEACH Mirrors High across Story Hard Mode, Boss Raids, and Arena PvP.',
    keyPoints: [
      'Characters with defense-shredding debuffs and gauge acceleration scale best into high-difficulty Raid bosses.',
      'Full-screen AoE ultimate skills dominate Arena PvP turn-1 initiative.',
      'Invest limit-break materials into your primary carry to Level 80 before spreading resources across sub-units.',
    ],
  },
  '/banners/home/en_home_14.webp': {
    category: 'BLEACH Mirrors High · Redraw Gacha Guide',
    summary:
      'Best characters to lock in from the tutorial Redraw Gacha in BLEACH Mirrors High and when to finalize your pull.',
    keyPoints: [
      'The tutorial Redraw Gacha allows infinite retries for 1 guaranteed SSR character from the initial pool.',
      'Roll your regular Pickup Gacha tickets first so you do not pick a duplicate from the Redraw Gacha.',
      'Byakuya Kuchiki and Toshiro Hitsugaya are top Redraw selections for balanced wave clear and crowd control.',
    ],
  },
  '/banners/home/en_home_15.webp': {
    category: 'BLEACH Mirrors High · Friend Invite Code Board',
    summary:
      'How the Friend Invite Campaign works in BLEACH Mirrors High, step-by-step code entry instructions, and milestone gem rewards.',
    keyPoints: [
      'Enter an invite code before reaching Player Rank 15 to claim immediate bonus summon currency.',
      'Earn additional milestone rewards as invited friends clear Main Story Chapter 1 through Chapter 3.',
      'Up to 5 invited player milestones count toward the maximum campaign reward cap.',
    ],
  },
  '/banners/home/en_home_16.webp': {
    category: 'Onimusha: Way of the Sword · Omamori Equipment Guide',
    summary:
      'Complete Omamori (Talisman) equipment system guide for Onimusha: Way of the Sword, covering slot unlocking, rarity scaling, and best-in-slot combat builds.',
    keyPoints: [
      'Equipping matching Omamori sets activates passive Issen critical counter damage and soul absorption multipliers.',
      'Prioritize Attack Speed and Critical Window Expansion Omamori for boss time-attack stages.',
      'Dismantle duplicate lower-rarity talismans to enhance your primary SSR Omamori to max rank.',
    ],
  },
};

interface VoteStoreState {
  counts: Record<string, number>;
  myVoted: Record<string, boolean>;
  pending: Record<string, boolean>;
}

const EMPTY_VOTE_STORE: VoteStoreState = { counts: {}, myVoted: {}, pending: {} };

export function AscalonHomeMacro({ portalData }: { portalData: HomePortalData }) {
  const {
    strategyWikis,
    recommendedRanking,
    upcomingGames,
    appStoreFreeRanking,
    appStoreSalesRanking,
    featuredArticles,
  } = portalData;

  const nextWiki = useMemo(
    () => strategyWikis.find((w) => w.wikiStatus === 'next') ?? strategyWikis[3],
    [strategyWikis]
  );
  const liveWikisCount = useMemo(
    () => strategyWikis.filter((w) => w.isInternal || w.wikiStatus === 'live').length,
    [strategyWikis]
  );
  const plannedWikisCount = useMemo(
    () => strategyWikis.filter((w) => !w.isInternal && w.wikiStatus !== 'live').length,
    [strategyWikis]
  );

  const [selectedEval, setSelectedEval] = useState<'ALL' | '5' | '4.5'>('ALL');
  const [showAllRanked, setShowAllRanked] = useState(false);

  const [selectedWindow, setSelectedWindow] = useState<string>('ALL');
  const [sortUpcomingBy, setSortUpcomingBy] = useState<'schedule' | 'votes' | 'chronos'>('votes');
  const [showAllUpcoming, setShowAllUpcoming] = useState(false);

  const [selectedRoadmapFilter, setSelectedRoadmapFilter] = useState<'ALL' | 'live' | 'next' | 'planned'>('ALL');
  const [selectedPlatform, setSelectedPlatform] = useState<'ALL' | 'Mobile App' | 'Console / PC'>('ALL');
  const [chartTab, setChartTab] = useState<'free' | 'sales'>('free');
  const [showAllArticles, setShowAllArticles] = useState(false);

  // Server-backed 1-Vote-Per-IP stores (upcoming calendar + wiki expansion roadmap)
  const [upcomingVotes, setUpcomingVotes] = useState<VoteStoreState>(EMPTY_VOTE_STORE);
  const [roadmapVotes, setRoadmapVotes] = useState<VoteStoreState>(EMPTY_VOTE_STORE);
  const [activeArticle, setActiveArticle] = useState<HomeFeaturedArticle | null>(null);
  const [activeGameReview, setActiveGameReview] = useState<HomeRecommendedGame | null>(null);
  const [activeWikiPlan, setActiveWikiPlan] = useState<HomeStrategyWiki | null>(null);

  useEffect(() => {
    let cancelled = false;
    const hydrateVoteScope = async (
      scope: string,
      setter: React.Dispatch<React.SetStateAction<VoteStoreState>>
    ) => {
      try {
        const res = await fetch(`/api/votes?scope=${encodeURIComponent(scope)}`, { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (cancelled || !data) return;
        const nextVoted: Record<string, boolean> = {};
        if (Array.isArray(data.myVotes)) {
          for (const id of data.myVotes) nextVoted[String(id)] = true;
        }
        setter({
          counts: data.counts && typeof data.counts === 'object' ? data.counts : {},
          myVoted: nextVoted,
          pending: {},
        });
      } catch {
        // Keep static baseline counts if offline
      }
    };

    void Promise.all([
      hydrateVoteScope('upcoming-games', setUpcomingVotes),
      hydrateVoteScope('wiki-roadmap', setRoadmapVotes),
    ]);
    return () => {
      cancelled = true;
    };
  }, []);

  const hasOpenModal = Boolean(activeArticle || activeGameReview || activeWikiPlan);
  useEffect(() => {
    if (!hasOpenModal) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
        setActiveGameReview(null);
        setActiveWikiPlan(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasOpenModal]);

  const castVoteForScope = async (
    scope: 'upcoming-games' | 'wiki-roadmap',
    targetId: string,
    store: VoteStoreState,
    setter: React.Dispatch<React.SetStateAction<VoteStoreState>>
  ) => {
    if (store.myVoted[targetId] || store.pending[targetId]) return;

    setter((prev) => ({
      counts: { ...prev.counts, [targetId]: (prev.counts[targetId] || 0) + 1 },
      myVoted: { ...prev.myVoted, [targetId]: true },
      pending: { ...prev.pending, [targetId]: true },
    }));

    try {
      const res = await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scope, targetId, mode: 'per-item' }),
      });
      const data = await res.json().catch(() => null);
      if ((res.ok || res.status === 409) && data) {
        const syncedVoted: Record<string, boolean> = {};
        if (Array.isArray(data.myVotes)) {
          for (const id of data.myVotes) syncedVoted[String(id)] = true;
        }
        syncedVoted[targetId] = true;
        setter((prev) => {
          const nextPending = { ...prev.pending };
          delete nextPending[targetId];
          return {
            counts: data.counts && typeof data.counts === 'object' ? data.counts : prev.counts,
            myVoted: syncedVoted,
            pending: nextPending,
          };
        });
        return;
      }
    } catch {
      // Roll back below
    }

    setter((prev) => {
      const nextVoted = { ...prev.myVoted };
      delete nextVoted[targetId];
      const nextPending = { ...prev.pending };
      delete nextPending[targetId];
      return {
        counts: { ...prev.counts, [targetId]: Math.max(0, (prev.counts[targetId] || 1) - 1) },
        myVoted: nextVoted,
        pending: nextPending,
      };
    });
  };

  const serverVoteCounts = upcomingVotes.counts;
  const myVotedIds = upcomingVotes.myVoted;
  const pendingVoteIds = upcomingVotes.pending;
  const handleVoteUpcoming = (gameId: string) =>
    void castVoteForScope('upcoming-games', gameId, upcomingVotes, setUpcomingVotes);
  const handleVoteRoadmap = (wikiKey: string) =>
    void castVoteForScope('wiki-roadmap', wikiKey, roadmapVotes, setRoadmapVotes);

  // Filter Top 25 Recommended Mobile Games
  const filteredRecommended = useMemo(() => {
    return recommendedRanking.filter((item) => {
      if (selectedEval !== 'ALL' && item.evaluation !== selectedEval) return false;
      return true;
    });
  }, [recommendedRanking, selectedEval]);

  const displayedRecommended = showAllRanked ? filteredRecommended : filteredRecommended.slice(0, 8);
  const displayedArticles = showAllArticles ? featuredArticles : featuredArticles.slice(0, 6);

  // Filter & Sort Upcoming Games Release Calendar
  const upcomingWindows = [
    'ALL',
    'November 2026',
    'December 2026',
    'Within 2026',
    'January 2027',
    'February 2027',
    'Within 2027',
    'Within 2029',
    'TBA',
  ];

  const liveChronoCount = useMemo(
    () =>
      upcomingGames.filter(
        (g) =>
          Boolean(parseUpcomingReleaseIso(g.releaseDate, g.status)) ||
          Boolean(parseReleasedLaunchIso(g.releaseDate, g.status))
      ).length,
    [upcomingGames]
  );

  const filteredUpcoming = useMemo(() => {
    const list = upcomingGames.filter((g) => {
      if (selectedWindow !== 'ALL' && g.category !== selectedWindow) return false;
      if (sortUpcomingBy === 'chronos') {
        const hasExactChrono =
          Boolean(parseUpcomingReleaseIso(g.releaseDate, g.status)) ||
          Boolean(parseReleasedLaunchIso(g.releaseDate, g.status));
        if (!hasExactChrono) return false;
      }
      return true;
    });

    if (sortUpcomingBy === 'chronos') {
      return [...list].sort((a, b) => {
        const aUp = parseUpcomingReleaseIso(a.releaseDate, a.status);
        const bUp = parseUpcomingReleaseIso(b.releaseDate, b.status);
        if (aUp && bUp) return Date.parse(aUp) - Date.parse(bUp);
        if (aUp && !bUp) return -1;
        if (!aUp && bUp) return 1;
        const aRel = parseReleasedLaunchIso(a.releaseDate, a.status);
        const bRel = parseReleasedLaunchIso(b.releaseDate, b.status);
        if (aRel && bRel) return Date.parse(bRel) - Date.parse(aRel);
        return 0;
      });
    }

    if (sortUpcomingBy === 'votes') {
      return [...list].sort(
        (a, b) =>
          b.votes + (serverVoteCounts[b.id] || 0) - (a.votes + (serverVoteCounts[a.id] || 0))
      );
    }
    return list;
  }, [upcomingGames, selectedWindow, sortUpcomingBy, serverVoteCounts]);

  const displayedUpcoming = showAllUpcoming ? filteredUpcoming : filteredUpcoming.slice(0, 8);

  // Filter Strategy Wiki Expansion Roadmap
  const filteredWikis = useMemo(() => {
    return strategyWikis.filter((w) => {
      const status = w.wikiStatus || (w.isInternal ? 'live' : 'planned');
      if (selectedRoadmapFilter !== 'ALL' && status !== selectedRoadmapFilter) return false;
      if (selectedPlatform === 'Mobile App' && !w.platform.includes('Mobile')) return false;
      if (selectedPlatform === 'Console / PC' && !w.platform.includes('Console')) return false;
      return true;
    });
  }, [strategyWikis, selectedRoadmapFilter, selectedPlatform]);

  return (
    <div className="min-h-screen bg-[#090d16] text-[#e2e8f0]">
      {/* Sticky Top Global Portal Header */}
      <header className="sticky top-0 z-40 border-b border-[#1e293b] bg-[#0b101b]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-2 sm:gap-3 px-3 sm:px-4 py-2">
          <Link prefetch={false} href="/" className="flex shrink-0 items-center gap-2 sm:gap-2.5 group min-w-0">
            <AscalonMark className="h-8 w-8 sm:h-9 sm:w-9 shrink-0" />
            <span className="text-[14px] sm:text-base font-black tracking-tight text-white group-hover:text-[#60a5fa] transition-colors whitespace-nowrap">
              ASCALON<span className="text-[#38bdf8]">.FUN</span>
            </span>
          </Link>

          <nav className="hidden lg:flex shrink-0 items-center gap-5 xl:gap-6 text-[13px] font-extrabold text-[#e8eff8] whitespace-nowrap">
            <a href="#live-wikis" className="shrink-0 hover:text-[#60a5fa] transition-colors">
              Wikis
            </a>
            <a href="#featured-articles" className="shrink-0 hover:text-[#60a5fa] transition-colors">
              Guides
            </a>
            <a href="#upcoming-calendar" className="shrink-0 hover:text-[#60a5fa] transition-colors">
              Releases
            </a>
            <a href="#recommended-ranking" className="shrink-0 hover:text-[#60a5fa] transition-colors">
              Top Games
            </a>
            <a href="#appstore-rankings" className="shrink-0 hover:text-[#60a5fa] transition-colors">
              Charts
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <GlobalOmniSearch />
          </div>
        </div>

        {/* Compact Mobile Horizontal Section Jump Bar */}
        <div className="lg:hidden border-t border-[#161f33] bg-[#090d16]/90 px-2 py-1.5">
          <div className="no-scrollbar flex items-center justify-between gap-1 overflow-x-auto text-[11.5px] font-bold">
            <a href="#live-wikis" className="shrink-0 px-2 py-0.5 text-[#dbe7f7] hover:text-white">
              Wikis
            </a>
            <a href="#featured-articles" className="shrink-0 px-2 py-0.5 text-[#dbe7f7] hover:text-white">
              Guides
            </a>
            <a href="#upcoming-calendar" className="shrink-0 px-2 py-0.5 text-[#dbe7f7] hover:text-white">
              Releases
            </a>
            <a href="#recommended-ranking" className="shrink-0 px-2 py-0.5 text-[#dbe7f7] hover:text-white">
              Top Games
            </a>
            <a href="#appstore-rankings" className="shrink-0 px-2 py-0.5 text-[#dbe7f7] hover:text-white">
              Charts
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-[1280px] px-2.5 sm:px-3.5 py-3 sm:py-4 space-y-5">
        <h1 className="sr-only">Ascalon.fun — English Gacha &amp; Mobile Strategy Wikis, Tier Lists &amp; Release Calendar</h1>

        {/* Portal Above-the-Fold 7-Game Live Wikis Showcase (Zero Text Overlay on Artwork) */}
        <section id="live-wikis" className="space-y-3">
          {/* Flagship Split Card: Arknights: Endfield */}
          <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr] md:h-[212px] overflow-hidden rounded-xl border border-[#243049] bg-[#111726]">
            <Link prefetch={false} href="/arknights-endfield" className="block aspect-[16/9] md:aspect-auto md:h-full overflow-hidden bg-[#090d16]">
              <img
                src="/banners/games/endfield-hero.webp"
                alt="Arknights: Endfield Strategy Wiki"
                className="h-full w-full object-cover object-[50%_20%] hover:scale-[1.02] transition-transform duration-300"
              />
            </Link>
            <div className="flex flex-col justify-between gap-3 p-4 sm:p-5 border-t md:border-t-0 md:border-l border-[#1e293b]">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/banners/home/icons/portal_icon_012.jpeg"
                    alt="Arknights: Endfield"
                    className="h-11 w-11 rounded-xl border border-yellow-400/70 object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <Link prefetch={false} href="/arknights-endfield" className="block truncate text-lg sm:text-xl font-black text-white hover:text-yellow-300 transition-colors">
                      Arknights: Endfield
                    </Link>
                    <div className="text-xs font-semibold text-yellow-300">Ver 1.7 Live Wiki · 35 Operators</div>
                  </div>
                </div>
                <p className="text-xs sm:text-[13px] text-[#cbd5e1] leading-relaxed">
                  35 ranked Operators, Ver 1.7 Reroll &amp; Scouts, 9 elemental 4-unit teams, and active Oroberyl codes.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                <Link
                  prefetch={false}
                  href="/arknights-endfield/tier-list"
                  style={{ color: '#020617' }}
                  className="rounded-lg bg-yellow-400 hover:bg-yellow-300 px-2.5 py-1.5 text-center text-xs font-black transition-colors"
                >
                  Tier List
                </Link>
                <Link
                  prefetch={false}
                  href="/arknights-endfield/reroll"
                  className="rounded-lg border border-[#2c3b59] bg-[#161f33] hover:bg-[#1e293b] px-2.5 py-1.5 text-center text-xs font-bold text-white transition-colors"
                >
                  Reroll
                </Link>
                <Link
                  prefetch={false}
                  href="/arknights-endfield/teams"
                  className="rounded-lg border border-[#2c3b59] bg-[#161f33] hover:bg-[#1e293b] px-2.5 py-1.5 text-center text-xs font-bold text-white transition-colors"
                >
                  Best Teams
                </Link>
                <Link
                  prefetch={false}
                  href="/arknights-endfield/codes"
                  className="rounded-lg border border-[#2c3b59] bg-[#161f33] hover:bg-[#1e293b] px-2.5 py-1.5 text-center text-xs font-bold text-white transition-colors"
                >
                  Codes
                </Link>
              </div>
            </div>
          </div>

          {/* Symmetrical 6-Game Clean Card Grid (3x2 Desktop / 2x3 Tablet / 1x6 Mobile) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              {
                title: 'NTE (Neverness to Everness)',
                href: '/nte',
                banner: '/banners/games/nte-official-en.webp',
                objectPos: 'object-center',
                icon: '/banners/home/icons/portal_icon_037.webp',
                accentClass: 'hover:border-purple-400',
                titleHover: 'group-hover:text-purple-300',
                links: [
                  { label: 'Tier List', href: '/nte/tier-list' },
                  { label: 'Reroll', href: '/nte/reroll' },
                  { label: 'Teams', href: '/nte/teams' },
                  { label: 'Codes', href: '/nte/codes' },
                ],
              },
              {
                title: 'Stella Sora',
                href: '/stella-sora',
                banner: '/banners/games/stella-sora-official-en.webp',
                objectPos: 'object-center',
                icon: '/banners/home/icons/portal_icon_041.webp',
                accentClass: 'hover:border-rose-400',
                titleHover: 'group-hover:text-rose-300',
                links: [
                  { label: 'Tier List', href: '/stella-sora/tier-list' },
                  { label: 'Reroll', href: '/stella-sora/reroll' },
                  { label: 'Teams', href: '/stella-sora/teams' },
                  { label: 'Codes', href: '/stella-sora/codes' },
                ],
              },
              {
                title: 'Star Savior',
                href: '/starsavior',
                banner: '/banners/starsavior/eyecatch/gameinfo_01.webp',
                objectPos: 'object-top',
                icon: '/banners/home/icons/portal_icon_026.webp',
                accentClass: 'hover:border-emerald-400',
                titleHover: 'group-hover:text-emerald-300',
                links: [
                  { label: 'Tier List', href: '/starsavior/tier-list' },
                  { label: 'Reroll', href: '/starsavior/reroll' },
                  { label: '59 Saviors', href: '/starsavior/characters' },
                  { label: 'Codes', href: '/starsavior/guides/promo-codes' },
                ],
              },
              {
                title: 'Azur Promilia',
                href: '/azur-promilia',
                banner: '/banners/games/azur-promilia-hero.webp',
                objectPos: 'object-[28%_center]',
                icon: '/banners/home/icons/portal_icon_080.webp',
                accentClass: 'hover:border-teal-400',
                titleHover: 'group-hover:text-teal-300',
                links: [
                  { label: 'Tier List', href: '/azur-promilia/tier-list' },
                  { label: 'Reroll', href: '/azur-promilia/reroll' },
                  { label: 'Teams', href: '/azur-promilia/teams' },
                  { label: 'Selectors', href: '/azur-promilia/selectors' },
                ],
              },
              {
                title: 'Silver Palace',
                href: '/silver-palace',
                banner: '/banners/games/silver-palace-hero-detective.jpg',
                objectPos: 'object-[50%_20%]',
                icon: '/banners/home/icons/portal_icon_087.webp',
                accentClass: 'hover:border-amber-400',
                titleHover: 'group-hover:text-amber-300',
                links: [
                  { label: 'Tier List', href: '/silver-palace/tier-list' },
                  { label: 'Characters', href: '/silver-palace/characters' },
                  { label: 'Gacha', href: '/silver-palace/gacha-reroll' },
                  { label: 'Combat', href: '/silver-palace/combat-guide' },
                ],
              },
              {
                title: 'ANANTA',
                href: '/ananta',
                banner: '/banners/games/ananta-official-en.webp',
                objectPos: 'object-[55%_25%]',
                icon: '/banners/home/icons/portal_icon_116.webp',
                accentClass: 'hover:border-sky-400',
                titleHover: 'group-hover:text-sky-300',
                links: [
                  { label: 'Characters', href: '/ananta/characters' },
                  { label: 'No-Gacha', href: '/ananta/gameplay' },
                  { label: 'PC Specs', href: '/ananta/pc-specs' },
                ],
              },
            ].map((game) => (
              <div
                key={game.href}
                className={`group flex flex-col overflow-hidden rounded-xl border border-[#243049] bg-[#111726] transition-colors ${game.accentClass}`}
              >
                <Link prefetch={false} href={game.href} className="block aspect-[16/9] w-full overflow-hidden bg-[#090d16]">
                  <img
                    src={game.banner}
                    alt={game.title}
                    className={`h-full w-full object-cover ${game.objectPos} group-hover:scale-[1.03] transition-transform duration-300`}
                  />
                </Link>
                <div className="flex items-center gap-2.5 p-3 border-t border-[#1e293b]">
                  <Link prefetch={false} href={game.href} className="shrink-0">
                    <img
                      src={game.icon}
                      alt={game.title}
                      className="h-9 w-9 rounded-lg border border-[#334155] object-cover"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      prefetch={false}
                      href={game.href}
                      className={`block truncate text-[13.5px] font-black text-white transition-colors ${game.titleHover}`}
                    >
                      {game.title}
                    </Link>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-bold text-[#93c5fd]">
                      {game.links.map((ql) => (
                        <Link key={ql.href} prefetch={false} href={ql.href} className="hover:text-white hover:underline">
                          {ql.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2-Column Portal Body: Left Editorial Feed + Right Sticky Widgets */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-4 items-start">
          <div className="min-w-0 space-y-5">
            {/* 1. Live Strategy Guides & Tier Lists (Direct Internal Links) */}
            <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-3">
              <AppMediaH2 id="featured-articles">
                Live Strategy Guides &amp; Tier Lists
              </AppMediaH2>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
                {[
                  {
                    href: '/arknights-endfield/tier-list',
                    img: '/banners/games/endfield-hero.webp',
                    objectPos: 'object-[50%_20%]',
                    title: 'Arknights: Endfield Ver 1.7 Operator Tier List & Active Codes',
                    sub: '35 Operators · 9 Meta Teams',
                  },
                  {
                    href: '/nte/tier-list',
                    img: '/banners/games/nte-official-en.webp',
                    objectPos: 'object-center',
                    title: 'NTE Ver 1.4 Esper Tier List, Esper Link Squads & Codes',
                    sub: '24 Espers · Active Gift Codes',
                  },
                  {
                    href: '/stella-sora/tier-list',
                    img: '/banners/games/stella-sora-official-en.webp',
                    objectPos: 'object-center',
                    title: 'Stella Sora Trekker Tier List & 6 Elemental Teams',
                    sub: '20 Trekkers · Start Dash Reroll',
                  },
                  {
                    href: '/azur-promilia/tier-list',
                    img: '/banners/games/azur-promilia-hero.webp',
                    objectPos: 'object-[28%_center]',
                    title: 'Azur Promilia V1.0 Tier List & 5-Star Selector Priority',
                    sub: '22 Units · No 50/50 Pity',
                  },
                  {
                    href: '/starsavior/tier-list',
                    img: '/banners/starsavior/eyecatch/gameinfo_01.webp',
                    objectPos: 'object-top',
                    title: 'Star Savior PvE & PvP Tier List + Active Promo Codes',
                    sub: '59 Saviors · 85 Arcana Cards',
                  },
                  {
                    href: '/silver-palace/gacha-reroll',
                    img: '/banners/games/silver-palace-hero-detective.jpg',
                    objectPos: 'object-[50%_20%]',
                    title: 'Silver Palace 100-Pull Pity System & ANANTA No-Gacha Guide',
                    sub: 'Upcoming Flagship RPG Hubs',
                  },
                ].map((guide) => (
                  <Link
                    key={guide.href}
                    prefetch={false}
                    href={guide.href}
                    className="group flex flex-col overflow-hidden rounded-lg border border-[#243049] bg-[#0f1626] hover:border-[#3b82f6] transition-colors"
                  >
                    <div className="aspect-video w-full overflow-hidden bg-[#090d16] border-b border-[#1e293b]">
                      <img
                        src={guide.img}
                        alt={guide.title}
                        className={`h-full w-full object-cover ${guide.objectPos} group-hover:scale-[1.03] transition-transform`}
                        loading="eager"
                      />
                    </div>
                    <div className="p-2.5 flex-1 space-y-1">
                      <div className="text-[12.5px] font-bold text-white group-hover:text-[#60a5fa] leading-snug line-clamp-2">
                        {guide.title}
                      </div>
                      <div className="text-[11px] font-semibold text-[#9fb3d1]">{guide.sub}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <AdsterraSlot variant="leaderboard" />

        {/* 2. Upcoming Gacha Release Calendar */}
        <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <AppMediaH2 id="upcoming-calendar">
              Upcoming Gacha Release Calendar ({upcomingGames.length})
            </AppMediaH2>

            <div className="no-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-1.5 text-[12px] font-extrabold">
              <button
                type="button"
                onClick={() => setSortUpcomingBy('votes')}
                className={`shrink-0 whitespace-nowrap rounded px-2.5 py-1 transition-colors ${
                  sortUpcomingBy === 'votes'
                    ? 'bg-[#2563eb] text-white'
                    : 'bg-[#161f33] text-[#e8eff8] hover:text-white'
                }`}
              >
                Top Votes
              </button>
              <button
                type="button"
                onClick={() => setSortUpcomingBy('chronos')}
                className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 rounded px-2.5 py-1 transition-colors ${
                  sortUpcomingBy === 'chronos'
                    ? 'bg-[#2563eb] text-white'
                    : 'bg-[#161f33] text-[#93c5fd] hover:text-white'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Chronos ({liveChronoCount})</span>
              </button>
              <button
                type="button"
                onClick={() => setSortUpcomingBy('schedule')}
                className={`shrink-0 whitespace-nowrap rounded px-2.5 py-1 transition-colors ${
                  sortUpcomingBy === 'schedule'
                    ? 'bg-[#2563eb] text-white'
                    : 'bg-[#161f33] text-[#e8eff8] hover:text-white'
                }`}
              >
                Schedule
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-[#c8d4e6]">
            <p>
              Upcoming mobile &amp; cross-platform gacha RPGs synchronized to JST (<strong className="text-[#93c5fd]">1 vote/IP</strong>).
            </p>
            <LiveJstWallClock className="hidden sm:inline-flex shrink-0" />
          </div>

          {/* Release Window Filter Bar */}
          <div className="no-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-1.5 rounded-lg border border-[#243049] bg-[#0f1626] p-2">
            {upcomingWindows.map((win) => (
              <button
                key={win}
                type="button"
                onClick={() => setSelectedWindow(win)}
                className={`shrink-0 whitespace-nowrap rounded px-2.5 py-1 text-[12px] font-bold transition-colors ${
                  selectedWindow === win
                    ? 'bg-[#2563eb] text-white'
                    : 'bg-[#161f33] text-[#e8eff8] hover:text-white'
                }`}
              >
                {win === 'ALL' ? `All (${upcomingGames.length})` : win}
              </button>
            ))}
          </div>

          {/* Compact 2-Column Upcoming Release Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {displayedUpcoming.map((g) => {
              const hasVoted = Boolean(myVotedIds[g.id]);
              const isPending = Boolean(pendingVoteIds[g.id]);
              const totalVotes = g.votes + (serverVoteCounts[g.id] || 0);
              const launchIso = parseUpcomingReleaseIso(g.releaseDate, g.status);
              const releasedIso = parseReleasedLaunchIso(g.releaseDate, g.status);
              return (
                <div
                  key={g.id}
                  className="flex flex-col justify-between rounded-lg border border-[#243049] bg-[#0f1626] p-2.5 space-y-2 hover:border-[#3b82f6]/50 transition-colors"
                >
                  <div className="flex items-start gap-2.5">
                    <img
                      src={g.iconUrl}
                      alt={g.title}
                      className="h-12 w-12 rounded-lg border border-[#334155] bg-[#090d16] object-cover shrink-0"
                      loading="lazy"
                    />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <span className="text-[11px] font-bold">
                          <span className="text-[#93c5fd]">{g.releaseDate}</span>
                          <span className="text-[#64748b] mx-1">·</span>
                          <span className={g.status === 'Released' ? 'text-emerald-300' : 'text-amber-300'}>
                            {g.status}
                          </span>
                        </span>
                        {launchIso ? (
                          <LiveJstCountdown targetIso={launchIso} prefix="In" compact />
                        ) : releasedIso ? (
                          <LiveJstCountdown startIso={releasedIso} compact />
                        ) : null}
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-extrabold text-white text-[13.5px]">
                          {g.title}
                        </span>
                        <a
                          href={g.articleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 text-[10.5px] font-bold text-[#60a5fa] hover:underline"
                          title={`Verify ${g.title} release schedule on AppMedia`}
                        >
                          Source ↗
                        </a>
                      </div>
                      <p className="line-clamp-1 text-[11.5px] text-[#cbd5e1]">
                        {g.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[#1e293b] pt-1.5 text-[11px]">
                    <span className="truncate font-medium text-[#9fb3d1]">
                      {g.publisher || 'TBA'}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-black text-[#fbbf24] font-mono">
                        ▲ {totalVotes.toLocaleString('en-US')}
                      </span>
                      <button
                        type="button"
                        disabled={hasVoted || isPending}
                        onClick={() => handleVoteUpcoming(g.id)}
                        className={`rounded px-2 py-0.5 text-[11px] font-extrabold transition-colors ${
                          hasVoted
                            ? 'bg-[#10b981]/20 text-[#34d399] border border-[#10b981]/40 cursor-default'
                            : 'bg-[#2563eb] hover:bg-[#1d4ed8] text-white'
                        }`}
                      >
                        {hasVoted ? '✓ Voted' : '+1 Vote'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredUpcoming.length > 8 && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setShowAllUpcoming(!showAllUpcoming)}
                className="rounded-lg border border-[#3b82f6]/60 bg-[#161f33] hover:bg-[#1e293b] px-4 py-1.5 text-[12.5px] font-extrabold text-[#93c5fd] transition-colors"
              >
                {showAllUpcoming
                  ? 'Show Top 8 Upcoming Games'
                  : `Show All ${filteredUpcoming.length} Upcoming Games`}
              </button>
            </div>
          )}
        </section>

            <AdsterraSlot variant="midbanner" />

            {/* 3. Top Mobile Games (Compact 2-Column Visual Cards) */}
            <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <AppMediaH2 id="recommended-ranking">
                  Top Mobile Games ({recommendedRanking.length})
                </AppMediaH2>
                <div className="flex items-center gap-1.5">
                  {(['ALL', '5', '4.5'] as const).map((ev) => (
                    <button
                      key={ev}
                      type="button"
                      onClick={() => setSelectedEval(ev)}
                      className={`rounded-lg px-2.5 py-1 text-[11.5px] font-extrabold transition-colors ${
                        selectedEval === ev
                          ? 'bg-[#2563eb] text-white'
                          : 'bg-[#161f33] text-[#e8eff8] hover:text-white'
                      }`}
                    >
                      {ev === 'ALL' ? `All (${recommendedRanking.length})` : `★ ${ev}`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {displayedRecommended.map((game) => {
                  const rankBadgeColor =
                    game.rank === 1
                      ? 'bg-[#f59e0b] text-slate-950'
                      : game.rank === 2
                      ? 'bg-[#cbd5e1] text-slate-950'
                      : game.rank === 3
                      ? 'bg-[#d97706] text-white'
                      : 'bg-[#1e293b] text-[#93c5fd]';

                  const cleanGenre = game.genre.replace(/[·\s]+$/, '').trim();

                  return (
                    <button
                      key={game.id}
                      type="button"
                      onClick={() => setActiveGameReview(game)}
                      className="text-left flex items-start gap-2.5 rounded-lg border border-[#243049] bg-[#0f1626] p-2.5 hover:border-[#3b82f6]/60 transition-colors"
                    >
                      <img
                        src={game.iconUrl}
                        alt={game.title}
                        className="h-12 w-12 rounded-xl border border-[#334155] bg-[#090d16] object-cover shrink-0"
                        loading="eager"
                      />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`rounded px-1.5 py-0.5 text-[10px] font-black ${rankBadgeColor}`}>
                            #{game.rank}
                          </span>
                          <span className="text-[11.5px] font-black text-[#fbbf24]">
                            ★ {game.evaluation}
                          </span>
                        </div>
                        <div className="truncate text-[13px] font-black text-white">
                          {game.title}
                        </div>
                        <div className="truncate text-[11px] font-semibold text-[#9fb3d1]">
                          {cleanGenre}
                        </div>
                        <div className="line-clamp-1 text-[11px] text-[#cbd5e1]">
                          {game.outline}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {filteredRecommended.length > 8 && (
                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAllRanked(!showAllRanked)}
                    className="rounded-lg border border-[#3b82f6]/60 bg-[#161f33] hover:bg-[#1e293b] px-4 py-1.5 text-[12.5px] font-extrabold text-[#93c5fd] transition-colors"
                  >
                    {showAllRanked
                      ? 'Show Top 8 Ranked Games'
                      : `Show All ${filteredRecommended.length} Ranked Games`}
                  </button>
                </div>
              )}
            </section>

            {/* 4. AppMedia Translated Feature Coverage */}
            <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <AppMediaH2 id="appmedia-coverage">
                  AppMedia Translated Feature Coverage
                </AppMediaH2>
                {featuredArticles.length > 6 && (
                  <button
                    type="button"
                    onClick={() => setShowAllArticles(!showAllArticles)}
                    className="rounded-lg border border-[#2c3b59] bg-[#161f33] hover:bg-[#1e293b] px-2.5 py-1 text-[11.5px] font-bold text-[#93c5fd] transition-colors"
                  >
                    {showAllArticles ? 'Show Top 6' : `All Articles (${featuredArticles.length})`}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
                {displayedArticles.map((art) => (
                  <button
                    key={art.thumbUrl}
                    type="button"
                    onClick={() => setActiveArticle(art)}
                    className="group text-left flex flex-col overflow-hidden rounded-lg border border-[#243049] bg-[#0f1626] hover:border-[#3b82f6] transition-colors"
                  >
                    <div className="aspect-video w-full overflow-hidden bg-[#090d16] border-b border-[#1e293b]">
                      <img
                        src={art.thumbUrl}
                        alt={art.title}
                        className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-2.5 flex-1">
                      <div className="text-[12.5px] font-bold text-white group-hover:text-[#60a5fa] leading-snug line-clamp-2">
                        {art.title}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

        <AdsterraSlot variant="native" />

        {/* 4. Ascalon.fun Strategy Wiki Hub & Expansion Roadmap */}
        <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="space-y-1">
              <AppMediaH2 id="strategy-wikis">
                Wiki Expansion Roadmap ({plannedWikisCount} Queued)
              </AppMediaH2>
              <p className="text-[12.5px] text-[#c8d4e6]">
                <strong className="text-emerald-300">Star Savior</strong>, <strong className="text-yellow-300">Endfield</strong>, <strong className="text-teal-300">Azur Promilia</strong>, <strong className="text-purple-300">NTE</strong>, <strong className="text-rose-300">Stella Sora</strong>, <strong className="text-amber-300">Silver Palace</strong> &amp; <strong className="text-sky-300">ANANTA</strong> are live · <strong className="text-[#93c5fd]">{nextWiki?.title || 'Honkai: Nexus Anima'}</strong> ({nextWiki?.launchWindow || 'Spring 2027'}) is next.
              </p>
            </div>
            {nextWiki && (() => {
              const nextKey = nextWiki.id || 'silver-palace';
              const nextVotes = (nextWiki.baseVotes || 0) + (roadmapVotes.counts[nextKey] || 0);
              const nextVoted = Boolean(roadmapVotes.myVoted[nextKey]);
              const nextPending = Boolean(roadmapVotes.pending[nextKey]);
              return (
                <button
                  type="button"
                  disabled={nextVoted || nextPending}
                  onClick={() => handleVoteRoadmap(nextKey)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12px] font-black transition-colors ${
                    nextVoted
                      ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300 cursor-default'
                      : 'border-amber-400/60 bg-amber-500/15 text-amber-200 hover:bg-amber-400 hover:text-slate-950'
                  }`}
                >
                  <span>{nextVoted ? `✓ ${nextWiki.title} Prioritized` : `+1 Prioritize ${nextWiki.title}`}</span>
                  <span className="font-mono text-[11px]">({nextVotes.toLocaleString('en-US')})</span>
                </button>
              );
            })()}
          </div>

          {/* Roadmap Status + Platform Filter Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-y border-[#1e293b] py-2">
            <div className="no-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'ALL', label: `All (${strategyWikis.length})` },
                  { id: 'live', label: `Live (${liveWikisCount})` },
                  { id: 'next', label: 'Next (1)' },
                  { id: 'planned', label: `Queue (${Math.max(0, plannedWikisCount - 1)})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedRoadmapFilter(tab.id)}
                  className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1 text-[12px] font-extrabold transition-colors ${
                    selectedRoadmapFilter === tab.id
                      ? 'bg-[#2563eb] text-white'
                      : 'bg-[#161f33] text-[#e8eff8] hover:bg-[#1e293b]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="no-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-1.5">
              {(['ALL', 'Mobile App', 'Console / PC'] as const).map((plat) => (
                <button
                  key={plat}
                  type="button"
                  onClick={() => setSelectedPlatform(plat)}
                  className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1 text-[12px] font-bold transition-colors ${
                    selectedPlatform === plat
                      ? 'bg-[#0ea5e9] text-slate-950 font-black'
                      : 'bg-[#161f33] text-[#c8d4e6] hover:text-white'
                  }`}
                >
                  {plat === 'ALL' ? 'All Platforms' : plat}
                </button>
              ))}
            </div>
          </div>

          {/* Full Step-by-Step Game Expansion Queue */}
          {filteredWikis.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#334155] bg-[#0f1626] p-6 text-center text-[13px] text-[#c8d4e6]">
              No titles match the current roadmap filter.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5">
              {filteredWikis.map((w, idx) => {
                const status = w.wikiStatus || (w.isInternal ? 'live' : 'planned');
                const wikiKey = w.id || w.title;
                const voteTotal = (w.baseVotes || 0) + (roadmapVotes.counts[wikiKey] || 0);
                const myVotedThis = Boolean(roadmapVotes.myVoted[wikiKey]);

                const cardFrameStyle =
                  status === 'live'
                    ? 'border-emerald-500/75 bg-[#0e2026] hover:border-emerald-300'
                    : status === 'next'
                    ? 'border-amber-500/75 bg-[#1f1912] hover:border-amber-300'
                    : 'border-[#243049] bg-[#0f1626] hover:border-[#3b82f6]/70 hover:bg-[#141d31]';

                const subLabel =
                  status === 'live'
                    ? null
                    : w.launchWindow && w.launchWindow !== 'Expansion Queue'
                    ? w.launchWindow
                    : w.platform;

                const showVotes = status !== 'live' && (voteTotal > 0 || myVotedThis);

                const content = (
                  <div
                    className={`flex flex-col items-center justify-between rounded-lg border p-2.5 text-center transition-all h-full gap-1.5 ${cardFrameStyle}`}
                  >
                    <img
                      src={w.iconUrl}
                      alt={w.title}
                      className={`h-14 w-14 rounded-xl border object-cover bg-[#090d16] ${
                        status === 'live'
                          ? 'border-emerald-400'
                          : status === 'next'
                          ? 'border-amber-400'
                          : 'border-[#334155]'
                      }`}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="w-full space-y-0.5">
                      <div className="text-[12.5px] font-bold text-white line-clamp-2 leading-tight">
                        {w.title}
                      </div>
                      {subLabel && (
                        <div
                          className={`text-[10.5px] font-semibold truncate ${
                            status === 'next' ? 'text-amber-300' : 'text-[#9fb3d1]'
                          }`}
                        >
                          {subLabel}
                        </div>
                      )}
                      {showVotes && (
                        <div
                          className={`font-mono text-[10px] font-bold ${
                            myVotedThis ? 'text-emerald-300' : 'text-[#9fb3d1]'
                          }`}
                        >
                          ▲ {voteTotal}
                        </div>
                      )}
                    </div>
                  </div>
                );

                return status === 'live' ? (
                  <Link prefetch={false} key={`${wikiKey}-${idx}`} href={w.href}>
                    {content}
                  </Link>
                ) : (
                  <button
                    key={`${wikiKey}-${idx}`}
                    type="button"
                    onClick={() => setActiveWikiPlan(w)}
                    className="text-left h-full"
                  >
                    {content}
                  </button>
                );
              })}
            </div>
          )}
        </section>
          </div>

          {/* Right Sticky Portal Sidebar */}
          <aside className="space-y-4 lg:sticky lg:top-16 min-w-0">
            {/* Popular Wiki Pages */}
            <section className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
              <AppMediaH3>Popular Wiki Pages</AppMediaH3>
              <div className="divide-y divide-[#1e293b]">
                {[
                  {
                    href: '/arknights-endfield/tier-list',
                    icon: '/banners/home/icons/portal_icon_012.jpeg',
                    title: 'Endfield Tier List',
                    sub: '35 Operators · Teams & Codes',
                  },
                  {
                    href: '/nte/tier-list',
                    icon: '/banners/home/icons/portal_icon_037.webp',
                    title: 'NTE Tier List & Codes',
                    sub: '24 Espers · Ver 1.4 Meta',
                  },
                  {
                    href: '/stella-sora/tier-list',
                    icon: '/banners/home/icons/portal_icon_041.webp',
                    title: 'Stella Sora Tier List',
                    sub: '20 Trekkers · Elemental Teams',
                  },
                  {
                    href: '/azur-promilia/tier-list',
                    icon: '/banners/home/icons/portal_icon_080.webp',
                    title: 'Azur Promilia Tier List',
                    sub: '22 Units · Selectors & Kibo',
                  },
                  {
                    href: '/starsavior/tier-list',
                    icon: '/banners/home/icons/portal_icon_026.webp',
                    title: 'Star Savior Tier List',
                    sub: '59 Saviors · PvE & PvP',
                  },
                  {
                    href: '/silver-palace/gacha-reroll',
                    icon: '/banners/home/icons/portal_icon_087.webp',
                    title: 'Silver Palace 100 Pity',
                    sub: '14 Characters · No 50/50',
                  },
                  {
                    href: '/ananta/characters',
                    icon: '/banners/home/icons/portal_icon_116.webp',
                    title: 'ANANTA Roster',
                    sub: '11 Characters · No Gacha',
                  },
                ].map((item) => (
                  <Link
                    key={item.href}
                    prefetch={false}
                    href={item.href}
                    className="group flex items-center gap-2.5 py-2 hover:bg-[#141d30] px-1.5 rounded transition-colors"
                  >
                    <img
                      src={item.icon}
                      alt=""
                      className="h-9 w-9 rounded-lg border border-[#334155] object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12.5px] font-extrabold text-white group-hover:text-sky-300">
                        {item.title}
                      </div>
                      <div className="truncate text-[10.5px] text-[#9fb3d1]">{item.sub}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Tabbed App Store Top Free & Top Grossing Charts */}
            <section id="appstore-rankings" className="rounded-xl border border-[#243049] bg-[#111726] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <AppMediaH3>App Store Charts</AppMediaH3>
                <div className="flex items-center gap-1 rounded-lg bg-[#0b111e] p-1 border border-[#243049]">
                  <button
                    type="button"
                    onClick={() => setChartTab('free')}
                    style={chartTab === 'free' ? { color: '#020617' } : undefined}
                    className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold transition-colors ${
                      chartTab === 'free'
                        ? 'bg-amber-400'
                        : 'text-[#cbd5e1] hover:text-white'
                    }`}
                  >
                    Top Free
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartTab('sales')}
                    style={chartTab === 'sales' ? { color: '#020617' } : undefined}
                    className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold transition-colors ${
                      chartTab === 'sales'
                        ? 'bg-amber-400'
                        : 'text-[#cbd5e1] hover:text-white'
                    }`}
                  >
                    Top Grossing
                  </button>
                </div>
              </div>

              <div className="divide-y divide-[#1e293b]">
                {(chartTab === 'free' ? appStoreFreeRanking : appStoreSalesRanking).map((app) => {
                  const matchedRec = recommendedRanking.find((r) => r.title === app.title);
                  const isSales = chartTab === 'sales';
                  return (
                    <button
                      key={`${chartTab}-${app.rank}`}
                      type="button"
                      onClick={() => {
                        if (matchedRec) {
                          setActiveGameReview(matchedRec);
                        } else {
                          setActiveGameReview({
                            rank: app.rank,
                            id: `${chartTab}-${app.rank}`,
                            title: app.title,
                            titleJa: app.titleJa,
                            evaluation: isSales ? '5' : '4.5',
                            genre: isSales ? 'Top Grossing Mobile Game' : 'Mobile App / RPG',
                            releaseDate: 'Currently Live',
                            outline: `Ranked #${app.rank} on the App Store ${
                              isSales ? 'Top Grossing / Sales' : 'Top Free'
                            } Chart.`,
                            points: [
                              `Currently charting at #${app.rank} on App Store.`,
                              'Available on iOS App Store and Google Play Store.',
                            ],
                            iconUrl: app.iconUrl,
                            iosUrl: '',
                            androidUrl: '',
                          });
                        }
                      }}
                      className="w-full text-left flex items-center gap-2.5 py-2 hover:bg-[#141d30] px-1.5 rounded transition-colors"
                    >
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-black shrink-0 ${
                          isSales ? 'bg-[#f59e0b] text-slate-950' : 'bg-[#2563eb] text-white'
                        }`}
                      >
                        {app.rank}
                      </span>
                      <img
                        src={app.iconUrl}
                        alt={app.title}
                        className="h-9 w-9 rounded-lg border border-[#334155] object-cover shrink-0"
                        loading="lazy"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-white text-[12.5px] truncate">{app.title}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <AdsterraSlot variant="duo-box" />
          </aside>
        </div>
      </main>

      {/* Ultrawide Desktop Sticky Skyscrapers (>=1640px, zero content overlap) */}
      <aside
        aria-label="Sponsored side rails"
        className="pointer-events-none fixed inset-x-0 top-24 z-30 hidden min-[1640px]:flex justify-between px-3"
      >
        <div className="pointer-events-auto w-[172px]">
          <AdsterraSlot variant="skyscraper" minViewportWidth={1640} />
        </div>
        <div className="pointer-events-auto w-[172px]">
          <AdsterraSlot variant="half-skyscraper" minViewportWidth={1640} />
        </div>
      </aside>

      {/* English Strategy Article Summary Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-4 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88dvh] overflow-y-auto overscroll-contain rounded-xl border border-[#3b82f6] bg-[#111726] p-4 sm:p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#1e293b] pb-3">
              <div>
                <div className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#93c5fd]">
                  {ARTICLE_SUMMARIES[activeArticle.thumbUrl]?.category || 'Featured Strategy Guide'}
                </div>
                <h3 className="text-base sm:text-lg font-black text-white mt-0.5">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="rounded-lg border border-[#334155] bg-[#1e293b] px-2.5 py-1 text-[12.5px] font-extrabold text-white hover:bg-[#334155]"
              >
                ✕ Close
              </button>
            </div>

            <div className="overflow-hidden rounded-lg border border-[#243049] bg-[#090d16]">
              <img
                src={activeArticle.thumbUrl}
                alt={activeArticle.title}
                className="w-full h-auto object-contain block"
              />
            </div>

            <p className="text-[13.5px] sm:text-[14.5px] text-[#e2e8f0] leading-relaxed">
              {ARTICLE_SUMMARIES[activeArticle.thumbUrl]?.summary}
            </p>

            {ARTICLE_SUMMARIES[activeArticle.thumbUrl]?.keyPoints && (
              <div className="rounded-lg border border-[#243049] bg-[#0f1626] p-3.5 space-y-2">
                <div className="text-[12.5px] font-extrabold text-[#fbbf24]">
                  Key Strategy Checkpoints
                </div>
                <ul className="space-y-1.5 text-[13.5px] text-[#e8eff8]">
                  {ARTICLE_SUMMARIES[activeArticle.thumbUrl].keyPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#3b82f6] font-black">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#1e293b]">
              <Link prefetch={false}
                href="/starsavior"
                onClick={() => setActiveArticle(null)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] px-4 py-2 text-[13.5px] font-black text-white transition-colors"
              >
                <span>Browse Star Savior Strategy Wiki →</span>
              </Link>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="rounded-lg border border-[#334155] bg-[#161f33] px-3.5 py-1.5 text-[12.5px] font-bold text-[#e8eff8] hover:text-white"
              >
                Back to Portal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* English Game Review Summary Modal */}
      {activeGameReview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-4 backdrop-blur-sm"
          onClick={() => setActiveGameReview(null)}
        >
          <div
            className="w-full max-w-xl max-h-[88dvh] overflow-y-auto overscroll-contain rounded-xl border border-[#3b82f6] bg-[#111726] p-4 sm:p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#1e293b] pb-3">
              <div className="flex items-center gap-3">
                <img
                  src={activeGameReview.iconUrl}
                  alt={activeGameReview.title}
                  className="h-14 w-14 rounded-xl border border-[#334155] object-cover shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#2563eb] px-2 py-0.5 text-[11.5px] font-black text-white">
                      Rank #{activeGameReview.rank}
                    </span>
                    <span className="text-[12.5px] font-black text-[#fbbf24]">
                      ★ {activeGameReview.evaluation} / 5.0
                    </span>
                  </div>
                  <h3 className="text-base font-black text-white mt-1">{activeGameReview.title}</h3>
                  <div className="text-[12.5px] text-[#93c5fd]">{activeGameReview.genre}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveGameReview(null)}
                className="rounded-lg border border-[#334155] bg-[#1e293b] px-2.5 py-1 text-[12.5px] font-extrabold text-white hover:bg-[#334155]"
              >
                ✕ Close
              </button>
            </div>

            <div className="rounded bg-[#141c2e] border border-[#1e293b] p-3 text-[13.5px] font-bold text-white">
              {activeGameReview.outline}
            </div>

            {activeGameReview.points.length > 0 && (
              <div className="rounded-lg border border-[#243049] bg-[#0f1626] p-3.5 space-y-2">
                <div className="text-[12.5px] font-extrabold text-[#fbbf24]">
                  Editorial Review Breakdown
                </div>
                <ul className="space-y-1.5 text-[13.5px] text-[#e8eff8]">
                  {activeGameReview.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#3b82f6] font-black">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#1e293b]">
              <Link prefetch={false}
                href="/starsavior"
                onClick={() => setActiveGameReview(null)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] px-4 py-2 text-[13.5px] font-black text-white transition-colors"
              >
                <span>Explore Flagship Star Savior Wiki →</span>
              </Link>
              <button
                type="button"
                onClick={() => setActiveGameReview(null)}
                className="rounded-lg border border-[#334155] bg-[#161f33] px-3.5 py-1.5 text-[12.5px] font-bold text-[#e8eff8] hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Wiki Expansion Roadmap Plan Modal */}
      {activeWikiPlan && (() => {
        const planStatus = activeWikiPlan.wikiStatus || (activeWikiPlan.isInternal ? 'live' : 'planned');
        const planKey = activeWikiPlan.id || activeWikiPlan.title;
        const planVotes = (activeWikiPlan.baseVotes || 0) + (roadmapVotes.counts[planKey] || 0);
        const planVoted = Boolean(roadmapVotes.myVoted[planKey]);
        const planPending = Boolean(roadmapVotes.pending[planKey]);

        const badgeClass =
          planStatus === 'live'
            ? 'bg-emerald-500 text-slate-950'
            : planStatus === 'next'
            ? 'bg-amber-400 text-slate-950'
            : 'bg-[#2563eb] text-white';

        const badgeText =
          planStatus === 'live'
            ? 'LIVE WIKI · ACTIVE NOW'
            : planStatus === 'next'
            ? 'NEXT WIKI (#2) · IN PRODUCTION'
            : 'PLANNED EXPANSION WIKI';

        const plannedModules = [
          'Endgame & PvE/PvP Character Tier List + Synergy Breakdown',
          'Starter Reroll Guide, Banner Value Evaluations & Pity Planning',
          'Full Character / Equipment Database with Stat & Build Filters',
          'Active Promo Codes, Maintenance Timers & Patch Note Trackers',
        ];

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
            onClick={() => setActiveWikiPlan(null)}
          >
            <div
              className="max-w-lg w-full rounded-xl border border-[#334155] bg-[#0f1626] p-5 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#1e293b] pb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={activeWikiPlan.iconUrl}
                    alt={activeWikiPlan.title}
                    className="h-14 w-14 rounded-xl border border-[#334155] object-cover shrink-0 bg-[#090d16]"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`rounded px-2 py-0.5 text-[11px] font-black ${badgeClass}`}>
                        {badgeText}
                      </span>
                      {activeWikiPlan.launchWindow && (
                        <span className="rounded border border-[#334155] bg-[#161f33] px-2 py-0.5 font-mono text-[11px] font-bold text-[#c8d4e6]">
                          {activeWikiPlan.launchWindow}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-white mt-1">
                      {activeWikiPlan.title}
                    </h3>
                    <div className="text-[12px] font-semibold text-[#93c5fd]">
                      {activeWikiPlan.publisher || 'Featured Studio'} · {activeWikiPlan.platform}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveWikiPlan(null)}
                  className="rounded-lg border border-[#334155] bg-[#1e293b] px-2.5 py-1 text-[12.5px] font-extrabold text-white hover:bg-[#334155]"
                >
                  ✕ Close
                </button>
              </div>

              {activeWikiPlan.launchIso && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-500/40 bg-[#1a1510] px-3 py-2">
                  <span className="text-[12px] font-extrabold text-amber-200">
                    Tracked Global Launch Window
                  </span>
                  <LiveJstCountdown
                    targetIso={activeWikiPlan.launchIso}
                    prefix="Launches in"
                  />
                </div>
              )}

              <div className="rounded-lg border border-[#1e293b] bg-[#141c2e] p-3 text-[13px] font-medium text-[#e8eff8] leading-relaxed">
                {activeWikiPlan.roadmapReason ||
                  `${activeWikiPlan.title} is scheduled in the Ascalon.fun strategy wiki expansion queue. Reader votes help prioritize full interactive database & tier list coverage.`}
              </div>

              <div className="rounded-lg border border-[#243049] bg-[#0b1120] p-3.5 space-y-2">
                <div className="text-[12px] font-extrabold text-[#93c5fd]">
                  {planStatus === 'live'
                    ? 'Active Strategy Wiki Modules'
                    : 'Planned Strategy Wiki Modules (Added Incrementally)'}
                </div>
                <ul className="space-y-1.5 text-[12.5px] text-[#dbe7f7]">
                  {plannedModules.map((mod) => (
                    <li key={mod} className="flex items-start gap-2">
                      <span className={planStatus === 'live' ? 'text-emerald-400 font-black' : 'text-amber-300 font-black'}>
                        {planStatus === 'live' ? '✓' : '•'}
                      </span>
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[#1e293b]">
                {planStatus === 'live' ? (
                  <Link prefetch={false}
                    href="/starsavior"
                    onClick={() => setActiveWikiPlan(null)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 px-4 py-2 text-[13px] font-black text-slate-950 transition-colors"
                  >
                    <span>Open Live Star Savior Wiki →</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled={planVoted || planPending}
                    onClick={() => handleVoteRoadmap(planKey)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-[13px] font-black transition-colors ${
                      planVoted
                        ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300 cursor-default'
                        : 'border-amber-400/70 bg-amber-400 hover:bg-amber-300 text-slate-950'
                    }`}
                  >
                    <span>{planVoted ? '✓ Voted for Next Wiki' : '+1 Vote to Prioritize This Wiki'}</span>
                    <span className="font-mono text-[12px]">({planVotes.toLocaleString('en-US')})</span>
                  </button>
                )}

                <div className="flex items-center gap-2">
                  <Link prefetch={false}
                    href="/starsavior"
                    onClick={() => setActiveWikiPlan(null)}
                    className="rounded-lg border border-[#3b82f6]/50 bg-[#172542] hover:bg-[#1e3257] px-3 py-1.5 text-[12px] font-extrabold text-[#93c5fd] hover:text-white transition-colors"
                  >
                    Explore Live Star Savior Wiki →
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveWikiPlan(null)}
                    className="rounded-lg border border-[#334155] bg-[#161f33] px-3 py-1.5 text-[12px] font-bold text-[#e8eff8] hover:text-white"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Footer & Direct SEO Strategy Directory */}
      <footer className="border-t border-[#1e293b] bg-[#070a12] py-8 text-[12.5px] text-[#a8b8d0]">
        <div className="mx-auto max-w-[1280px] px-4 space-y-6">
          <nav aria-label="Star Savior Strategy Guides & Top Builds Directory" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 border-b border-[#1e293b] pb-6 text-left">
            <div className="space-y-2">
              <div className="text-[11.5px] font-black uppercase tracking-wider text-white">
                Star Savior Tier Lists &amp; Databases
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                <Link prefetch={false} href="/starsavior" className="text-[#93c5fd] hover:underline">Wiki Portal</Link>
                <Link prefetch={false} href="/starsavior/tier-list" className="text-[#93c5fd] hover:underline">PvE Tier List</Link>
                <Link prefetch={false} href="/starsavior/reroll" className="text-[#93c5fd] hover:underline">Reroll Guide</Link>
                <Link prefetch={false} href="/starsavior/guides/pvp-tier-list" className="text-[#93c5fd] hover:underline">PvP Tier List</Link>
                <Link prefetch={false} href="/starsavior/characters" className="text-[#93c5fd] hover:underline">59 Characters</Link>
                <Link prefetch={false} href="/starsavior/arcana" className="text-[#93c5fd] hover:underline">85 Arcana</Link>
                <Link prefetch={false} href="/starsavior/guides/sr-characters" className="text-[#93c5fd] hover:underline">Best SR Units</Link>
                <Link prefetch={false} href="/starsavior/guides/sr-arcana" className="text-[#93c5fd] hover:underline">Best SR Arcana</Link>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[11.5px] font-black uppercase tracking-wider text-white">
                Codes, Boss Guides &amp; Tools
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                <Link prefetch={false} href="/starsavior/guides/promo-codes" className="text-[#93c5fd] hover:underline">Coupon Codes</Link>
                <Link prefetch={false} href="/starsavior/guides/dress-lacy-release-build" className="text-[#93c5fd] hover:underline">Dress Lacy (Dec 3)</Link>
                <Link prefetch={false} href="/starsavior/guides/cosmo-gate" className="text-[#93c5fd] hover:underline">Cosmo Gate P8</Link>
                <Link prefetch={false} href="/starsavior/guides/cube-palace" className="text-[#93c5fd] hover:underline">Cube Palace</Link>
                <Link prefetch={false} href="/starsavior/guides/rescue-journey-hard" className="text-[#93c5fd] hover:underline">Rescue Journey Hard</Link>
                <Link prefetch={false} href="/starsavior/guides/which-gacha-to-pull" className="text-[#93c5fd] hover:underline">Banner Pull Guide</Link>
                <Link prefetch={false} href="/starsavior/guides/event-choice-checker" className="text-[#93c5fd] hover:underline">Event Checker</Link>
                <Link prefetch={false} href="/starsavior/guides/gacha-rates" className="text-[#93c5fd] hover:underline">Gacha Rates</Link>
                <Link prefetch={false} href="/starsavior/guides/blessing-farming" className="text-[#93c5fd] hover:underline">Blessing Farming</Link>
                <Link prefetch={false} href="/starsavior/guides/character-stats-list" className="text-[#93c5fd] hover:underline">Lv.200 Stats</Link>
                <Link prefetch={false} href="/starsavior/guides/voice-actors" className="text-[#93c5fd] hover:underline">Voice Actors (CV)</Link>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[11.5px] font-black uppercase tracking-wider text-white">
                Live Game Wikis &amp; Top Builds
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                <Link prefetch={false} href="/arknights-endfield" className="text-yellow-300 font-bold hover:underline">Endfield Hub</Link>
                <Link prefetch={false} href="/arknights-endfield/tier-list" className="text-yellow-300 hover:underline">Endfield Tier List</Link>
                <Link prefetch={false} href="/nte" className="text-purple-300 font-bold hover:underline">NTE Hub</Link>
                <Link prefetch={false} href="/nte/tier-list" className="text-purple-300 hover:underline">NTE Tier List</Link>
                <Link prefetch={false} href="/nte/codes" className="text-purple-300 hover:underline">NTE Codes</Link>
                <Link prefetch={false} href="/stella-sora" className="text-rose-300 font-bold hover:underline">Stella Sora Hub</Link>
                <Link prefetch={false} href="/stella-sora/tier-list" className="text-rose-300 hover:underline">Stella Sora Tier List</Link>
                <Link prefetch={false} href="/stella-sora/teams" className="text-rose-300 hover:underline">Stella Sora Teams</Link>
                <Link prefetch={false} href="/azur-promilia" className="text-teal-300 font-bold hover:underline">Azur Promilia Hub</Link>
                <Link prefetch={false} href="/azur-promilia/tier-list" className="text-teal-300 hover:underline">Azur Promilia Tier List</Link>
                <Link prefetch={false} href="/silver-palace" className="text-amber-300 font-bold hover:underline">Silver Palace Hub</Link>
                <Link prefetch={false} href="/silver-palace/tier-list" className="text-amber-300 hover:underline">Silver Palace Tier List</Link>
                <Link prefetch={false} href="/silver-palace/gacha-reroll" className="text-amber-300 hover:underline">Silver Palace Gacha</Link>
                <Link prefetch={false} href="/silver-palace/combat-guide" className="text-amber-300 hover:underline">Silver Palace Combat</Link>
                <Link prefetch={false} href="/ananta" className="text-sky-300 font-bold hover:underline">ANANTA Hub</Link>
                <Link prefetch={false} href="/ananta/characters" className="text-sky-300 hover:underline">ANANTA Characters</Link>
                <Link prefetch={false} href="/ananta/gameplay" className="text-sky-300 hover:underline">ANANTA No-Gacha</Link>
                <Link prefetch={false} href="/ananta/pc-specs" className="text-sky-300 hover:underline">ANANTA PC Specs</Link>
                <Link prefetch={false} href="/starsavior/guides" className="text-[#93c5fd] hover:underline">All Star Savior Guides</Link>
                <Link prefetch={false} href="/starsavior/characters/amora" className="text-[#93c5fd] hover:underline">Amora</Link>
                <Link prefetch={false} href="/starsavior/characters/witch-of-favoritism" className="text-[#93c5fd] hover:underline">Witch of Favoritism</Link>
                <Link prefetch={false} href="/starsavior/characters/guile" className="text-[#93c5fd] hover:underline">Guile</Link>
                <Link prefetch={false} href="/starsavior/characters/bride-carmen" className="text-[#93c5fd] hover:underline">Bride Carmen</Link>
                <Link prefetch={false} href="/starsavior/characters/maid-ceres" className="text-[#93c5fd] hover:underline">Maid Ceres</Link>
                <Link prefetch={false} href="/starsavior/characters/bunny-charles" className="text-[#93c5fd] hover:underline">Bunnygirl Charlotte</Link>
                <Link prefetch={false} href="/starsavior/characters/professor-m" className="text-[#93c5fd] hover:underline">Professor M</Link>
                <Link prefetch={false} href="/starsavior/characters/swimsuit-smile" className="text-[#93c5fd] hover:underline">Smile: Sunshine Cat</Link>
                <Link prefetch={false} href="/starsavior/characters/dress-asherah" className="text-[#93c5fd] hover:underline">Dress Asherah</Link>
                <Link prefetch={false} href="/starsavior/characters/dana" className="text-[#93c5fd] hover:underline">Dana</Link>
              </div>
            </div>
          </nav>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
            <div>
              <strong className="text-white">Ascalon.fun</strong> · Mobile Game Rankings, Release Schedule &amp; Strategy Wiki Portal
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
              <Link prefetch={false} href="/starsavior" className="text-[#93c5fd] hover:underline">
                Star Savior Strategy Wiki
              </Link>
              <Link prefetch={false} href="/starsavior/tier-list" className="text-[#93c5fd] hover:underline">
                Star Savior Tier List
              </Link>
              <Link prefetch={false} href="/starsavior/characters" className="text-[#93c5fd] hover:underline">
                59 Characters Database
              </Link>
              <Link prefetch={false} href="/starsavior/arcana" className="text-[#93c5fd] hover:underline">
                85 Arcana Encyclopedia
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
