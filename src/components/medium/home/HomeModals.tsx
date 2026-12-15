'use client';

import React from 'react';
import Link from 'next/link';
import type { HomeRecommendedGame, HomeStrategyWiki } from '@/domain/schemas';
import { LiveJstCountdown } from '@/components/micro/LiveJstCountdown';
import { ModalDialog } from '@/components/micro/ModalDialog';
import { LIVE_WIKI_GAMES } from './homeData';
import type { VoteStoreState } from './useHomeVotes';

export interface HomeModalsProps {
  readonly activeGameReview: HomeRecommendedGame | null;
  readonly onCloseGameReview: () => void;
  readonly activeWikiPlan: HomeStrategyWiki | null;
  readonly onCloseWikiPlan: () => void;
  readonly roadmapVotes: VoteStoreState;
  readonly onVoteRoadmap: (wikiKey: string) => void;
}

const PLANNED_WIKI_MODULES = [
  'Endgame & PvE/PvP Character Tier List + Synergy Breakdown',
  'Starter Reroll Guide, Banner Value Evaluations & Pity Planning',
  'Full Character / Equipment Database with Stat & Build Filters',
  'Active Promo Codes, Maintenance Timers & Patch Note Trackers',
] as const;

function findLiveWikiForGame(gameTitle: string) {
  const normalizedTitle = gameTitle.toLowerCase();
  return LIVE_WIKI_GAMES.find((wiki) => {
    const wikiTitle = wiki.title.toLowerCase();
    const wikiSlugPhrase = wiki.href.replace(/^\//, '').replace(/-/g, ' ');
    return (
      normalizedTitle.includes(wikiTitle) ||
      wikiTitle.includes(normalizedTitle) ||
      normalizedTitle.includes(wikiSlugPhrase)
    );
  });
}

export function HomeModals({
  activeGameReview,
  onCloseGameReview,
  activeWikiPlan,
  onCloseWikiPlan,
  roadmapVotes,
  onVoteRoadmap,
}: HomeModalsProps) {
  const matchedLiveWiki = activeGameReview ? findLiveWikiForGame(activeGameReview.title) : undefined;

  const planStatus = activeWikiPlan
    ? activeWikiPlan.wikiStatus || (activeWikiPlan.isInternal ? 'live' : 'planned')
    : 'planned';
  const planKey = activeWikiPlan ? activeWikiPlan.id || activeWikiPlan.title : '';
  const planVotes = activeWikiPlan
    ? (activeWikiPlan.baseVotes || 0) + (roadmapVotes.counts[planKey] || 0)
    : 0;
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

  return (
    <>
      <ModalDialog
        open={Boolean(activeGameReview)}
        onClose={onCloseGameReview}
        maxWidthClass="max-w-xl"
        header={
          activeGameReview && (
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
                <h3 className="text-base font-black text-white mt-1">
                  {activeGameReview.title}
                </h3>
                <div className="text-[12.5px] text-[#93c5fd]">
                  {activeGameReview.genre}
                </div>
              </div>
            </div>
          )
        }
        footer={
          <div className={`flex items-center gap-3 ${matchedLiveWiki ? 'justify-between' : 'justify-end'}`}>
            {matchedLiveWiki && (
              <Link
                prefetch={false}
                href={matchedLiveWiki.href}
                onClick={onCloseGameReview}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] px-4 py-2 text-[13.5px] font-black text-white transition-colors"
              >
                <span>Open {matchedLiveWiki.title} Wiki →</span>
              </Link>
            )}
            <button
              type="button"
              onClick={onCloseGameReview}
              className="rounded-lg border border-[#334155] bg-[#161f33] px-3.5 py-1.5 text-[12.5px] font-bold text-[#e8eff8] hover:text-white"
            >
              Close
            </button>
          </div>
        }
      >
        {activeGameReview && (
          <>
            <div className="rounded bg-[#141c2e] border border-[#1e293b] p-3 text-[13.5px] font-bold text-white">
              {activeGameReview.outline}
            </div>

            {activeGameReview.points.length > 0 && (
              <div className="rounded-lg border border-[#243049] bg-[#0f1626] p-3.5 space-y-2">
                <div className="text-[12.5px] font-extrabold text-[#fbbf24]">
                  Key Highlights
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
          </>
        )}
      </ModalDialog>

      <ModalDialog
        open={Boolean(activeWikiPlan)}
        onClose={onCloseWikiPlan}
        maxWidthClass="max-w-lg"
        header={
          activeWikiPlan && (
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
          )
        }
        footer={
          activeWikiPlan && (
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              {planStatus === 'live' ? (
                <Link
                  prefetch={false}
                  href={activeWikiPlan.href}
                  onClick={onCloseWikiPlan}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 px-4 py-2 text-[13px] font-black text-slate-950 transition-colors"
                >
                  <span>Open {activeWikiPlan.title} Wiki →</span>
                </Link>
              ) : (
                <button
                  type="button"
                  disabled={planVoted || planPending}
                  onClick={() => onVoteRoadmap(planKey)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-[13px] font-black transition-colors ${
                    planVoted
                      ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300 cursor-default'
                      : 'border-amber-400/70 bg-amber-400 hover:bg-amber-300 text-slate-950'
                  }`}
                >
                  <span>
                    {planVoted
                      ? '✓ Voted for Next Wiki'
                      : '+1 Vote to Prioritize This Wiki'}
                  </span>
                  <span className="font-mono text-[12px]">
                    ({planVotes.toLocaleString('en-US')})
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={onCloseWikiPlan}
                className="rounded-lg border border-[#334155] bg-[#161f33] px-3 py-1.5 text-[12px] font-bold text-[#e8eff8] hover:text-white"
              >
                Close
              </button>
            </div>
          )
        }
      >
        {activeWikiPlan && (
          <>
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
                {PLANNED_WIKI_MODULES.map((mod) => (
                  <li key={mod} className="flex items-start gap-2">
                    <span
                      className={
                        planStatus === 'live'
                          ? 'text-emerald-400 font-black'
                          : 'text-amber-300 font-black'
                      }
                    >
                      {planStatus === 'live' ? '✓' : '•'}
                    </span>
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </ModalDialog>
    </>
  );
}
