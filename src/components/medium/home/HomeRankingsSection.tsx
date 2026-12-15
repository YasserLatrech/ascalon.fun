'use client';

import React, { useMemo, useState } from 'react';
import type { HomeAppStoreRankItem, HomeRecommendedGame } from '@/domain/schemas';
import { AppMediaPortalHeading } from '@/components/micro/AppMediaHeadings';
import { FilterBar } from '@/components/micro/FilterBar';

export interface HomeRankingsSectionProps {
  readonly appStoreFreeRanking: ReadonlyArray<HomeAppStoreRankItem>;
  readonly appStoreSalesRanking: ReadonlyArray<HomeAppStoreRankItem>;
  readonly recommendedRanking: ReadonlyArray<HomeRecommendedGame>;
  readonly onSelectGame: (game: HomeRecommendedGame) => void;
}

const DEFAULT_CHART_ROWS = 5;

function ChartRankColumn({
  title,
  items,
  isSales,
  recommendedRanking,
  onSelectGame,
}: {
  readonly title: string;
  readonly items: ReadonlyArray<HomeAppStoreRankItem>;
  readonly isSales: boolean;
  readonly recommendedRanking: ReadonlyArray<HomeRecommendedGame>;
  readonly onSelectGame: (game: HomeRecommendedGame) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, DEFAULT_CHART_ROWS);
  const canToggle = items.length > DEFAULT_CHART_ROWS;

  return (
    <div className="rounded-none border border-[#232e47] bg-[#101624] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between border-b border-[#232e47] bg-[#151e2e] px-3 py-2">
        <span className="text-[12.5px] font-black text-[#f8fafc]">{title}</span>
        <span className="text-[10.5px] font-bold text-[#9fb3d1]">App Store</span>
      </div>

      <div className="divide-y divide-[#1e293b] flex-1">
        {visible.map((app) => {
          const matchedRec = recommendedRanking.find((r) => r.title === app.title);
          return (
            <button
              key={`${title}-${app.rank}`}
              type="button"
              onClick={() => {
                if (matchedRec) {
                  onSelectGame(matchedRec);
                  return;
                }
                onSelectGame({
                  rank: app.rank,
                  id: `${isSales ? 'sales' : 'free'}-${app.rank}`,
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
              }}
              className="w-full text-left flex items-center gap-3 px-3 py-2.5 hover:bg-[#151e2e]/70 transition-colors"
            >
              <div className="relative shrink-0">
                <img
                  src={app.iconUrl}
                  alt={app.title}
                  className="h-11 w-11 rounded-xl border border-[#334155] object-cover bg-[#080b12]"
                  loading="lazy"
                />
                <span
                  className={`absolute -top-1.5 -left-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-[#080b12] text-[10px] font-black shadow ${
                    isSales ? 'bg-[#f59e0b] text-slate-950' : 'bg-[#2563eb] text-white'
                  }`}
                >
                  {app.rank}
                </span>
              </div>

              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="truncate text-[12.5px] font-extrabold text-[#60a5fa]">
                  {app.title}
                </div>
                <div className="text-[11px] font-black text-[#fbbf24]">
                  {isSales ? '★★★★★ Top Grossing' : '★★★★☆ Free Chart'}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {canToggle && (
        <div className="border-t border-[#243049] bg-[#0f1626] p-2 text-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="w-full text-[11.5px] font-extrabold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
          >
            {expanded ? `Show Top ${DEFAULT_CHART_ROWS}` : `Show Top ${items.length} →`}
          </button>
        </div>
      )}
    </div>
  );
}

export function HomeRankingsSection({
  appStoreFreeRanking,
  appStoreSalesRanking,
  recommendedRanking,
  onSelectGame,
}: HomeRankingsSectionProps) {
  const [selectedEval, setSelectedEval] = useState<'ALL' | '5' | '4.5'>('ALL');
  const [showAllRanked, setShowAllRanked] = useState(false);

  const filteredRecommended = useMemo(
    () =>
      recommendedRanking.filter(
        (item) => selectedEval === 'ALL' || item.evaluation === selectedEval,
      ),
    [recommendedRanking, selectedEval],
  );

  const displayedRecommended = showAllRanked
    ? filteredRecommended
    : filteredRecommended.slice(0, 8);

  return (
    <div className="space-y-6">
      {/* AppMedia 2-Column App Store Free & Grossing Rankings */}
      <section className="space-y-3">
        <AppMediaPortalHeading id="appstore-rankings">
          App Store Rankings
        </AppMediaPortalHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
          <ChartRankColumn
            title="Top Free Ranking"
            items={appStoreFreeRanking}
            isSales={false}
            recommendedRanking={recommendedRanking}
            onSelectGame={onSelectGame}
          />
          <ChartRankColumn
            title="Top Grossing Ranking"
            items={appStoreSalesRanking}
            isSales
            recommendedRanking={recommendedRanking}
            onSelectGame={onSelectGame}
          />
        </div>
      </section>

      {/* Recommended Mobile Games Editorial Ranking */}
      <section className="space-y-3">
        <AppMediaPortalHeading
          id="recommended-ranking"
          action={
            <FilterBar
              compact
              allowDeselect={false}
              options={[
                { value: 'ALL', label: `All (${recommendedRanking.length})` },
                { value: '5', label: '★ 5' },
                { value: '4.5', label: '★ 4.5' },
              ]}
              value={selectedEval}
              onChange={(val) => {
                if (val === 'ALL' || val === '5' || val === '4.5') {
                  setSelectedEval(val);
                }
              }}
            />
          }
        >
          Top Recommended Mobile Games ({recommendedRanking.length})
        </AppMediaPortalHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {displayedRecommended.map((game) => {
            const rankBadgeColor =
              game.rank === 1
                ? 'bg-[#f59e0b] text-slate-950'
                : game.rank === 2
                ? 'bg-[#cbd5e1] text-slate-950'
                : game.rank === 3
                ? 'bg-[#d97706] text-white'
                : 'bg-[#2563eb] text-white';

            const cleanGenre = game.genre.replace(/[·\s]+$/, '').trim();

            return (
              <button
                key={game.id}
                type="button"
                onClick={() => onSelectGame(game)}
                className="text-left flex items-start gap-3 rounded-none border border-[#232e47] bg-[#101624] p-2.5 hover:border-[#38bdf8]/70 hover:bg-[#151e2e] transition-colors"
              >
                <div className="relative shrink-0">
                  <img
                    src={game.iconUrl}
                    alt={game.title}
                    className="h-12 w-12 rounded-xl border border-[#334155] bg-[#080b12] object-cover"
                    loading="lazy"
                  />
                  <span
                    className={`absolute -top-1.5 -left-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-[#080b12] text-[10px] font-black shadow ${rankBadgeColor}`}
                  >
                    {game.rank}
                  </span>
                </div>

                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="truncate text-[13px] font-extrabold text-[#60a5fa]">
                      {game.title}
                    </div>
                    <span className="shrink-0 text-[11px] font-black text-[#fbbf24]">
                      ★ {game.evaluation}
                    </span>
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
          <div className="text-center pt-0.5">
            <button
              type="button"
              onClick={() => setShowAllRanked((prev) => !prev)}
              className="rounded-none border border-[#232e47] bg-[#101624] hover:bg-[#151e2e] hover:border-[#38bdf8]/60 px-4 py-1.5 text-[12px] font-extrabold text-[#60a5fa] transition-colors"
            >
              {showAllRanked
                ? 'Show Top 8 Ranked Games'
                : `Show All ${filteredRecommended.length} Ranked Games`}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
