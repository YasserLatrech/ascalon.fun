'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { HomeStrategyWiki } from '@/domain/schemas';
import { AppMediaPortalHeading } from '@/components/micro/AppMediaHeadings';
import { FilterBar } from '@/components/micro/FilterBar';
import type { VoteStoreState } from './useHomeVotes';

export interface HomeStrategyWikisSectionProps {
  readonly strategyWikis: ReadonlyArray<HomeStrategyWiki>;
  readonly votes: VoteStoreState;
  readonly onVote: (wikiKey: string) => void;
  readonly onSelectWiki: (wiki: HomeStrategyWiki) => void;
}

const INITIAL_BOX_ITEMS = 15;

function WikiIconCell({
  wiki,
  votes,
  onSelectWiki,
}: {
  readonly wiki: HomeStrategyWiki;
  readonly votes: VoteStoreState;
  readonly onSelectWiki: (wiki: HomeStrategyWiki) => void;
}) {
  const status = wiki.wikiStatus || (wiki.isInternal ? 'live' : 'planned');
  const wikiKey = wiki.id || wiki.title;
  const voteTotal = (wiki.baseVotes || 0) + (votes.counts[wikiKey] || 0);
  const myVotedThis = Boolean(votes.myVoted[wikiKey]);

  const ringClass =
    status === 'live'
      ? 'border-emerald-400/80 group-hover:border-emerald-300'
      : status === 'next'
      ? 'border-amber-400/85 group-hover:border-amber-300'
      : 'border-[#334155] group-hover:border-[#60a5fa]';

  const body = (
    <div className="group flex flex-col items-center text-center gap-1.5">
      <div className="relative">
        <img
          src={wiki.iconUrl}
          alt={wiki.title}
          className={`h-14 w-14 sm:h-16 sm:w-16 rounded-2xl border-2 object-cover bg-[#080b12] transition-transform duration-150 group-hover:-translate-y-0.5 ${ringClass}`}
          loading="lazy"
          decoding="async"
        />
        {status === 'live' && (
          <span className="absolute -bottom-1 -right-1 rounded bg-emerald-500 px-1 py-0.2 text-[9px] font-black text-slate-950 leading-tight shadow">
            LIVE
          </span>
        )}
        {status === 'next' && (
          <span className="absolute -bottom-1 -right-1 rounded bg-amber-400 px-1 py-0.2 text-[9px] font-black text-slate-950 leading-tight shadow">
            NEXT
          </span>
        )}
      </div>

      <span className="w-full text-[11.5px] font-bold leading-tight text-[#60a5fa] group-hover:text-[#93c5fd] group-hover:underline line-clamp-2">
        {wiki.title}
      </span>

      {status !== 'live' && (voteTotal > 0 || myVotedThis) && (
        <span
          className={`font-mono text-[10px] font-bold leading-none ${
            myVotedThis ? 'text-emerald-300' : 'text-[#9fb3d1]'
          }`}
        >
          ▲ {voteTotal}
        </span>
      )}
    </div>
  );

  return status === 'live' ? (
    <Link prefetch={false} href={wiki.href} className="block">
      {body}
    </Link>
  ) : (
    <button
      type="button"
      onClick={() => onSelectWiki(wiki)}
      className="block w-full text-center"
    >
      {body}
    </button>
  );
}

function WikiCategoryBox({
  title,
  badge,
  items,
  votes,
  onSelectWiki,
  collapsible = false,
}: {
  readonly title: string;
  readonly badge?: string;
  readonly items: ReadonlyArray<HomeStrategyWiki>;
  readonly votes: VoteStoreState;
  readonly onSelectWiki: (wiki: HomeStrategyWiki) => void;
  readonly collapsible?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);

  if (items.length === 0) return null;

  const visibleItems =
    collapsible && !expanded ? items.slice(0, INITIAL_BOX_ITEMS) : items;
  const canToggle = collapsible && items.length > INITIAL_BOX_ITEMS;

  return (
    <div className="rounded-none border border-[#232e47] bg-[#101624] p-3.5 space-y-3">
      <div className="flex items-center justify-between border-b border-[#232e47] pb-2">
        <div className="flex items-center gap-2">
          <h3 className="text-[13.5px] font-black text-[#f8fafc]">{title}</h3>
          {badge && (
            <span className="rounded-sm bg-[#2563eb] px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
              {badge}
            </span>
          )}
        </div>
        <span className="text-[11px] font-bold text-[#9fb3d1]">{items.length}</span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 gap-x-2.5 gap-y-3.5">
        {visibleItems.map((wiki, idx) => (
          <WikiIconCell
            key={`${wiki.id || wiki.title}-${idx}`}
            wiki={wiki}
            votes={votes}
            onSelectWiki={onSelectWiki}
          />
        ))}
      </div>

      {canToggle && (
        <div className="border-t border-[#232e47] pt-2.5 text-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="w-full rounded-none border border-[#232e47] bg-[#0e1422] hover:bg-[#151e2e] hover:border-[#38bdf8]/60 py-1.5 text-[12px] font-extrabold text-[#60a5fa] transition-colors"
          >
            {expanded ? 'Show Less' : `Show More (${items.length - INITIAL_BOX_ITEMS} More)`}
          </button>
        </div>
      )}
    </div>
  );
}

export function HomeStrategyWikisSection({
  strategyWikis,
  votes,
  onVote,
  onSelectWiki,
}: HomeStrategyWikisSectionProps) {
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'live' | 'next' | 'planned'>('ALL');

  const nextWiki = useMemo(
    () => strategyWikis.find((w) => w.wikiStatus === 'next') ?? strategyWikis[3],
    [strategyWikis],
  );
  const liveCount = useMemo(
    () => strategyWikis.filter((w) => w.isInternal || w.wikiStatus === 'live').length,
    [strategyWikis],
  );
  const plannedCount = useMemo(
    () => strategyWikis.filter((w) => !w.isInternal && w.wikiStatus !== 'live').length,
    [strategyWikis],
  );

  const filtered = useMemo(
    () =>
      strategyWikis.filter((w) => {
        const status = w.wikiStatus || (w.isInternal ? 'live' : 'planned');
        return statusFilter === 'ALL' || status === statusFilter;
      }),
    [strategyWikis, statusFilter],
  );

  const featuredItems = useMemo(
    () =>
      filtered.filter((w) => {
        const status = w.wikiStatus || (w.isInternal ? 'live' : 'planned');
        return status === 'live' || status === 'next';
      }),
    [filtered],
  );

  const mobileItems = useMemo(
    () => filtered.filter((w) => w.platform.includes('Mobile')),
    [filtered],
  );

  const consolePcItems = useMemo(
    () => filtered.filter((w) => w.platform.includes('Console')),
    [filtered],
  );

  const prioritizeAction = nextWiki
    ? (() => {
        const nextKey = nextWiki.id || 'silver-palace';
        const nextVotes = (nextWiki.baseVotes || 0) + (votes.counts[nextKey] || 0);
        const nextVoted = Boolean(votes.myVoted[nextKey]);
        const nextPending = Boolean(votes.pending[nextKey]);
        return (
          <button
            type="button"
            disabled={nextVoted || nextPending}
            onClick={() => onVote(nextKey)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-black transition-colors ${
              nextVoted
                ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300 cursor-default'
                : 'border-amber-400/60 bg-amber-500/15 text-amber-200 hover:bg-amber-400 hover:text-slate-950'
            }`}
          >
            <span>
              {nextVoted ? `✓ ${nextWiki.title} Prioritized` : `+1 Prioritize ${nextWiki.title}`}
            </span>
            <span className="font-mono text-[10.5px]">({nextVotes.toLocaleString('en-US')})</span>
          </button>
        );
      })()
    : undefined;

  return (
    <section className="space-y-3">
      <AppMediaPortalHeading id="strategy-wikis" action={prioritizeAction}>
        Game Strategy Wikis ({strategyWikis.length})
      </AppMediaPortalHeading>

      <FilterBar
        options={[
          { value: 'ALL', label: `All (${strategyWikis.length})` },
          { value: 'live', label: `Live (${liveCount})` },
          { value: 'next', label: 'Next (1)' },
          { value: 'planned', label: `Queue (${Math.max(0, plannedCount - 1)})` },
        ]}
        value={statusFilter}
        onChange={(val) => {
          if (val === 'ALL' || val === 'live' || val === 'next' || val === 'planned') {
            setStatusFilter(val);
          }
        }}
      />

      <div className="space-y-3">
        <WikiCategoryBox
          title="Featured Titles"
          badge="HOT"
          items={featuredItems}
          votes={votes}
          onSelectWiki={onSelectWiki}
        />

        <WikiCategoryBox
          title="Mobile Games"
          items={mobileItems}
          votes={votes}
          onSelectWiki={onSelectWiki}
          collapsible={statusFilter === 'ALL'}
        />

        <WikiCategoryBox
          title="Console / PC Games"
          items={consolePcItems}
          votes={votes}
          onSelectWiki={onSelectWiki}
          collapsible={statusFilter === 'ALL'}
        />
      </div>
    </section>
  );
}
