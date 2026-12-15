'use client';

import React, { useState } from 'react';
import type {
  HomePortalData,
  HomeRecommendedGame,
  HomeStrategyWiki,
} from '@/domain/schemas';
import { HomeStrategyWikisSection } from './HomeStrategyWikisSection';
import { HomeUpcomingSection } from './HomeUpcomingSection';
import { HomeRankingsSection } from './HomeRankingsSection';
import { HomeModals } from './HomeModals';
import { useHomeVotes } from './useHomeVotes';

export interface HomeInteractivePortalProps {
  readonly portalData: HomePortalData;
  readonly leaderboardAd: React.ReactNode;
  readonly midbannerAd: React.ReactNode;
  readonly nativeAd: React.ReactNode;
  readonly sidebar: React.ReactNode;
}

export function HomeInteractivePortal({
  portalData,
  leaderboardAd,
  midbannerAd,
  nativeAd,
  sidebar,
}: HomeInteractivePortalProps) {
  const {
    strategyWikis,
    recommendedRanking,
    upcomingGames,
    appStoreFreeRanking,
    appStoreSalesRanking,
  } = portalData;

  const { upcomingVotes, roadmapVotes, voteUpcoming, voteRoadmap } = useHomeVotes();
  const [activeGameReview, setActiveGameReview] = useState<HomeRecommendedGame | null>(null);
  const [activeWikiPlan, setActiveWikiPlan] = useState<HomeStrategyWiki | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] gap-4 items-start">
        <div className="min-w-0 space-y-6">
          <HomeStrategyWikisSection
            strategyWikis={strategyWikis}
            votes={roadmapVotes}
            onVote={voteRoadmap}
            onSelectWiki={setActiveWikiPlan}
          />

          {leaderboardAd}

          <HomeUpcomingSection
            upcomingGames={upcomingGames}
            votes={upcomingVotes}
            onVote={voteUpcoming}
          />

          {midbannerAd}

          <HomeRankingsSection
            appStoreFreeRanking={appStoreFreeRanking}
            appStoreSalesRanking={appStoreSalesRanking}
            recommendedRanking={recommendedRanking}
            onSelectGame={setActiveGameReview}
          />

          {nativeAd}
        </div>

        {sidebar}
      </div>

      <HomeModals
        activeGameReview={activeGameReview}
        onCloseGameReview={() => setActiveGameReview(null)}
        activeWikiPlan={activeWikiPlan}
        onCloseWikiPlan={() => setActiveWikiPlan(null)}
        roadmapVotes={roadmapVotes}
        onVoteRoadmap={voteRoadmap}
      />
    </>
  );
}
