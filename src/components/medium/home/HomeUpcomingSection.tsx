'use client';

import React, { useMemo, useState } from 'react';
import type { HomeUpcomingGame } from '@/domain/schemas';
import { AppMediaPortalHeading } from '@/components/micro/AppMediaHeadings';
import { FilterBar } from '@/components/micro/FilterBar';
import {
  LiveJstCountdown,
  LiveJstWallClock,
  parseReleasedLaunchIso,
  parseUpcomingReleaseIso,
} from '@/components/micro/LiveJstCountdown';
import { UPCOMING_WINDOWS } from './homeData';
import type { VoteStoreState } from './useHomeVotes';

export interface HomeUpcomingSectionProps {
  readonly upcomingGames: ReadonlyArray<HomeUpcomingGame>;
  readonly votes: VoteStoreState;
  readonly onVote: (gameId: string) => void;
}

const DEFAULT_COLUMN_ROWS = 5;

function CalendarColumnBox({
  title,
  items,
  votes,
  onVote,
}: {
  readonly title: string;
  readonly items: ReadonlyArray<HomeUpcomingGame>;
  readonly votes: VoteStoreState;
  readonly onVote: (gameId: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  if (items.length === 0) return null;

  const displayed = expanded ? items : items.slice(0, DEFAULT_COLUMN_ROWS);
  const canToggle = items.length > DEFAULT_COLUMN_ROWS;

  return (
    <div className="rounded-none border border-[#232e47] bg-[#101624] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between border-b border-[#232e47] bg-[#151e2e] px-3 py-2">
        <span className="text-[12.5px] font-black text-[#f8fafc]">{title}</span>
        <span className="text-[11px] font-bold text-[#9fb3d1]">{items.length}</span>
      </div>

      <div className="divide-y divide-[#1e293b] flex-1">
        {displayed.map((g) => {
          const hasVoted = Boolean(votes.myVoted[g.id]);
          const isPending = Boolean(votes.pending[g.id]);
          const totalVotes = g.votes + (votes.counts[g.id] || 0);
          const launchIso = parseUpcomingReleaseIso(g.releaseDate, g.status);
          const releasedIso = parseReleasedLaunchIso(g.releaseDate, g.status);

          return (
            <div key={g.id} className="p-2.5 hover:bg-[#151e2e]/60 transition-colors space-y-1.5">
              <div className="flex items-start gap-2.5">
                <img
                  src={g.iconUrl}
                  alt={g.title}
                  className="h-11 w-11 rounded-xl border border-[#334155] bg-[#080b12] object-cover shrink-0"
                  loading="lazy"
                />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[10.5px] font-bold">
                    <span className={g.status === 'Released' ? 'text-emerald-300' : 'text-[#93c5fd]'}>
                      {g.releaseDate}
                    </span>
                    {launchIso ? (
                      <LiveJstCountdown targetIso={launchIso} prefix="In" compact />
                    ) : releasedIso ? (
                      <LiveJstCountdown startIso={releasedIso} compact />
                    ) : null}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[13px] font-extrabold text-[#60a5fa]">
                      {g.title}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="truncate text-[#9fb3d1]">{g.publisher || 'TBA'}</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="font-mono text-[10.5px] font-black text-[#fbbf24]">
                        ▲ {totalVotes.toLocaleString('en-US')}
                      </span>
                      <button
                        type="button"
                        disabled={hasVoted || isPending}
                        onClick={() => onVote(g.id)}
                        className={`rounded px-1.5 py-0.5 text-[10.5px] font-extrabold transition-colors ${
                          hasVoted
                            ? 'bg-[#10b981]/20 text-[#34d399] border border-[#10b981]/40 cursor-default'
                            : 'bg-[#2563eb] hover:bg-[#1d4ed8] text-white'
                        }`}
                      >
                        {hasVoted ? '✓' : '+1'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
            {expanded
              ? `Show Top ${DEFAULT_COLUMN_ROWS}`
              : `View All ${items.length} Releases →`}
          </button>
        </div>
      )}
    </div>
  );
}

export function HomeUpcomingSection({
  upcomingGames,
  votes,
  onVote,
}: HomeUpcomingSectionProps) {
  const [selectedWindow, setSelectedWindow] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'schedule' | 'votes' | 'chronos'>('votes');

  const liveChronoCount = useMemo(
    () =>
      upcomingGames.filter(
        (g) =>
          Boolean(parseUpcomingReleaseIso(g.releaseDate, g.status)) ||
          Boolean(parseReleasedLaunchIso(g.releaseDate, g.status)),
      ).length,
    [upcomingGames],
  );

  const filtered = useMemo(() => {
    const list = upcomingGames.filter((g) => {
      if (selectedWindow !== 'ALL' && g.category !== selectedWindow) return false;
      if (sortBy === 'chronos') {
        const hasExactChrono =
          Boolean(parseUpcomingReleaseIso(g.releaseDate, g.status)) ||
          Boolean(parseReleasedLaunchIso(g.releaseDate, g.status));
        if (!hasExactChrono) return false;
      }
      return true;
    });

    if (sortBy === 'chronos') {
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

    if (sortBy === 'votes') {
      return [...list].sort(
        (a, b) =>
          b.votes + (votes.counts[b.id] || 0) - (a.votes + (votes.counts[a.id] || 0)),
      );
    }

    return list;
  }, [upcomingGames, selectedWindow, sortBy, votes.counts]);

  const upcomingBoxItems = useMemo(
    () => filtered.filter((g) => g.status !== 'Released' && g.category !== 'TBA'),
    [filtered],
  );

  const releasedOrTbaItems = useMemo(
    () => filtered.filter((g) => g.status === 'Released' || g.category === 'TBA'),
    [filtered],
  );

  const bothHaveItems = upcomingBoxItems.length > 0 && releasedOrTbaItems.length > 0;

  return (
    <section className="space-y-3">
      <AppMediaPortalHeading
        id="upcoming-calendar"
        action={
          <div className="flex flex-wrap items-center gap-2">
            <LiveJstWallClock className="hidden sm:inline-flex shrink-0" />
            <FilterBar
              compact
              allowDeselect={false}
              options={[
                { value: 'votes', label: 'Top Votes' },
                { value: 'chronos', label: `Chronos (${liveChronoCount})` },
                { value: 'schedule', label: 'Schedule' },
              ]}
              value={sortBy}
              onChange={(val) => {
                if (val === 'votes' || val === 'chronos' || val === 'schedule') {
                  setSortBy(val);
                }
              }}
            />
          </div>
        }
      >
        New Game Release Calendar ({upcomingGames.length})
      </AppMediaPortalHeading>

      <FilterBar
        options={UPCOMING_WINDOWS.map((win) => ({
          value: win,
          label: win === 'ALL' ? `All (${upcomingGames.length})` : win,
        }))}
        value={selectedWindow}
        onChange={setSelectedWindow}
      />

      <div className={`grid grid-cols-1 ${bothHaveItems ? 'md:grid-cols-2' : ''} gap-3 items-start`}>
        <CalendarColumnBox
          title="Upcoming Releases"
          items={upcomingBoxItems}
          votes={votes}
          onVote={onVote}
        />
        <CalendarColumnBox
          title="Recently Released & TBA"
          items={releasedOrTbaItems}
          votes={votes}
          onVote={onVote}
        />
      </div>
    </section>
  );
}
