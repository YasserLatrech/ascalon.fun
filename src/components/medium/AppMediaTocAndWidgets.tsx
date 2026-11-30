'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';

export interface TocItem {
  id: string;
  label: string;
  subItems?: { id: string; label: string }[];
}

export function AppMediaTocBox({ items, title = 'Table of Contents' }: { items: TocItem[]; title?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg border border-[#243049] bg-[#0f1626] overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#1e293b] bg-[#161f33] px-4 py-2.5">
        <div className="flex items-center gap-2 text-[14.5px] font-extrabold text-[#f8fafc]">
          <span className="text-[#3b82f6]">☰</span>
          <span>{title}</span>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded border border-[#2e3d5c] bg-[#0f172a] px-2.5 py-0.5 text-[12.5px] font-bold text-[#93c5fd] hover:border-[#3b82f6]"
        >
          {open ? 'Hide' : `Show (${items.length})`}
        </button>
      </div>
      {open && (
        <ol className="p-3.5 space-y-2 text-[13.5px]">
          {items.map((item, idx) => (
            <li key={item.id} className="space-y-1">
              <a
                href={`#${item.id}`}
                className="flex items-center gap-2 font-bold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
              >
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[#1e293b] text-[11.5px] font-extrabold text-[#93c5fd]">
                  {idx + 1}
                </span>
                <span>{item.label}</span>
              </a>
              {item.subItems && item.subItems.length > 0 && (
                <ul className="ml-6 space-y-1 border-l border-[#243049] pl-3 pt-0.5">
                  {item.subItems.map((sub) => (
                    <li key={sub.id}>
                      <a
                        href={`#${sub.id}`}
                        className="text-[12.5px] font-semibold text-[#c8d4e6] hover:text-[#60a5fa] hover:underline"
                      >
                        • {sub.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

const LATEST_UPDATE_TABS = [
  {
    key: 'coupons',
    tabLabel: 'Active Codes (Nov 30)',
    title: 'Active Codes Verified Nov 30: 26THXCAPTAIN1ST, ENDOFTHEJOURNEY & TOGETHER1STANNIV!',
    badge: 'UPDATED · NOV 30',
    description:
      'Active: 26THXCAPTAIN1ST (1,120 Gems + 300 1st Anniv Coins, ~Jan 13), ENDOFTHEJOURNEY (2,000 Gems, ~Dec 4), and TOGETHER1STANNIV (3 Reactors + Skill Reset, ~Dec 10). GIFTREADYANNIV1ST & half-anniversary codes expired.',
    links: [
      { label: 'All Active Coupon Codes & Redeem Guide', href: '/starsavior/guides/promo-codes' },
      { label: 'How to Reroll Fast Guide', href: '/starsavior/guides/how-to-reroll' },
    ],
  },
  {
    key: 'livestream',
    tabLabel: '1st Anniv Live!',
    title: '1st Anniversary Live: SSS Witch of Favoritism, FREE Guile (Gille) & 70 Free PU Tickets (~Dec 4)!',
    badge: 'RECOMMENDED',
    description:
      '1st Anniversary Pickup banners are LIVE until Dec 4, 04:00 JST! Claim FREE Chaos Caster Guile (Gille) on Day 1 Login + FREE Power SSR Arcana "Endless Dance" (Sector 6) + 70 free anniversary PU tickets from the 7-day Special Login Bonus (~Dec 3).',
    links: [
      { label: 'Should You Pull 1st Anniversary Gacha?', href: '/starsavior/guides/1st-anniversary-gacha' },
      { label: 'Witch of Favoritism Build & Evaluation', href: '/starsavior/characters/witch-of-favoritism' },
      { label: 'Guile (Gille) Build & Evaluation', href: '/starsavior/characters/guile' },
    ],
  },
  {
    key: 'dress-lacy',
    tabLabel: 'Dec 3: Dress Lacy!',
    title: 'Upcoming Dec 3 Limited: Sun Assassin Dress Lacy & Dec 17 Dress Carnelia Prep!',
    badge: 'UPCOMING · DEC 3',
    description:
      'Limited Sun Assassin Dress Lacy (only the 2nd Limited Savior after Carmen: Eternal Promise, 2.0% featured rate!) launches Dec 3 alongside 300 free New Year pulls, followed by Moon Striker Dress Carnelia on Dec 17.',
    links: [
      { label: 'Dress Lacy & Dress Carnelia Release & Pull Prep', href: '/starsavior/guides/dress-lacy-release-build' },
      { label: 'Active Gacha Priority Comparison (Save or Pull?)', href: '/starsavior/guides/which-gacha-to-pull' },
    ],
  },
  {
    key: 'bunny-scarlet',
    tabLabel: 'Bunny Scarlet PU',
    title: 'Nov 19 Rerun: Bunnygirl Scarlet & "The Great and Amazing Bunny Girl" (~Dec 3, Skip!)',
    badge: 'GACHA · NOV 19',
    description:
      'Bunnygirl Scarlet Pickup (Char ★★☆☆☆ / Arcana ★★☆☆☆) runs Nov 19 – Dec 3, 04:00 JST (replacing Frey: Noble Princess). Both are easy skips — prioritize Witch of Favoritism / Guile or save gems for Limited Dress Lacy releasing Dec 3!',
    links: [
      { label: 'Active Gacha Priority Comparison (3 Live Banners)', href: '/starsavior/guides/which-gacha-to-pull' },
      { label: 'Bunnygirl Scarlet Build & Evaluation', href: '/starsavior/characters/bunny-scarlet' },
    ],
  },
  {
    key: 'cosmo-p8',
    tabLabel: 'Nov 26 Patch & Hunt Lv.22',
    title: 'Nov 26 Update Live: Hunt Quest Lv.22, Vol. 6 Collectible Box & Reobserve Cap +10!',
    badge: 'PATCH · NOV 26',
    description:
      'Hunt Quest expanded up to Lv.22, Apocalypse Box Vol. 6 added the "Lacy: WHAT" Icon & Emote, Ready-Made Puppy: Lydia entered Standard Observation, and Willpower Supply raised max Reobserve Blessings to 15 per Journey. (Cosmo Gate P8 concluded Nov 26 JST.)',
    links: [
      { label: 'Nov 26 & Nov 19 Patch Notes Summary', href: '/starsavior/guides/patch-notes' },
      { label: 'Cosmo Gate P8 Boss Guide (Archive)', href: '/starsavior/guides/cosmo-gate' },
    ],
  },
  {
    key: 'custom-wishlist',
    tabLabel: 'Custom Wishlist (+Gwen)',
    title: 'Cosmic & Standard Custom Observation Updated (Gwen Added to Pool!)',
    badge: 'GACHA',
    description:
      'Gwen has joined the Standard & Custom Observation pool! Lock in LB1+ Asherah: Waltz of Starlight alongside top Cosmic & standard SSRs using Standard Tickets (and wishlist Bunnygirl Scarlet here rather than pulling her PU).',
    links: [
      { label: 'Custom Observation Wishlist Priority', href: '/starsavior/guides/custom-observation' },
      { label: 'Reroll Tier List & Stopping Line', href: '/starsavior/reroll' },
    ],
  },
  {
    key: 'tier-update',
    tabLabel: 'Strongest Ranking!',
    title: 'Strongest Tier List (Nov 30 Verified) — Witch of Favoritism (SSS), Guile & Gwen (SS)!',
    badge: 'RECOMMENDED',
    description:
      'Order Striker Witch of Favoritism leads Tier-0 SSS alongside Amora, Professor M, Carmen: Eternal Promise, Bunnygirl Charlotte, and Smile: Sunshine Cat. Gwen promoted to SS Rank alongside free Cosmic Caster Guile and Maid Ceres!',
    links: [
      { label: 'Strongest Character Ranking', href: '/starsavior/tier-list' },
      { label: 'Gauntlet (PvP) Strongest Ranking', href: '/starsavior/guides/pvp-tier-list' },
    ],
  },
];

export function AppMediaLatestUpdatesTabs() {
  const [activeKey, setActiveKey] = useState(LATEST_UPDATE_TABS[0].key);
  const current = LATEST_UPDATE_TABS.find((t) => t.key === activeKey) || LATEST_UPDATE_TABS[0];

  return (
    <div className="space-y-3">
      <div className="no-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap gap-1.5 pb-0.5">
        {LATEST_UPDATE_TABS.map((tab) => {
          const isAct = tab.key === activeKey;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveKey(tab.key)}
              className={`shrink-0 whitespace-nowrap rounded border px-3 py-1.5 text-[12.5px] font-extrabold transition-colors ${
                isAct
                  ? 'border-[#3b82f6] bg-[#2563eb] text-white shadow-sm'
                  : 'border-[#243049] bg-[#141c2e] text-[#e8eff8] hover:border-[#3b82f6] hover:text-white'
              }`}
            >
              {tab.tabLabel}
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-[#243049] bg-[#0f1626] p-4 space-y-2.5">
        <h3 className="text-[14px] font-extrabold text-white">{current.title}</h3>
        <p className="text-[13.5px] text-[#e8eff8] leading-relaxed">{current.description}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          {current.links.map((lnk) => (
            <Link prefetch={false}
              key={lnk.href + lnk.label}
              href={lnk.href}
              className="flex items-center gap-1.5 rounded bg-[#161f33] hover:bg-[#1e293b] border border-[#263452] px-3 py-2 text-[13.5px] font-bold text-[#60a5fa]"
            >
              <span>▶</span>
              <span>{lnk.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export interface PollOption {
  rank: number;
  name: string;
  slug: string;
  imageUrl: string;
  votes: number;
  percent: number;
}

export function AppMediaCommunityPoll({
  title,
  subtitle,
  initialOptions,
  pollKey = 'starsavior-community-poll',
}: {
  title: string;
  subtitle: string;
  initialOptions: PollOption[];
  pollKey?: string;
}) {
  const [serverCounts, setServerCounts] = useState<Record<string, number>>({});
  const [votedSlug, setVotedSlug] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const scope = `poll:${pollKey}`;

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/votes?scope=${encodeURIComponent(scope)}`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        if (data.counts && typeof data.counts === 'object') {
          setServerCounts(data.counts);
        }
        if (Array.isArray(data.myVotes) && data.myVotes.length > 0) {
          setVotedSlug(String(data.myVotes[0]));
        }
      })
      .catch(() => {
        // Keep baseline poll options if offline
      });
    return () => {
      cancelled = true;
    };
  }, [scope]);

  const options = useMemo(() => {
    const merged = initialOptions.map((o) => ({
      ...o,
      votes: o.votes + (serverCounts[o.slug] || 0),
    }));
    const total = Math.max(
      1,
      merged.reduce((acc, o) => acc + o.votes, 0)
    );
    return merged
      .map((o) => ({
        ...o,
        percent: Number(((o.votes / total) * 100).toFixed(1)),
      }))
      .sort((a, b) => b.votes - a.votes)
      .map((o, i) => ({ ...o, rank: i + 1 }));
  }, [initialOptions, serverCounts]);

  const handleVote = async (slug: string) => {
    if (votedSlug || isSubmitting) return;

    setIsSubmitting(true);
    setVotedSlug(slug);
    setServerCounts((prev) => ({ ...prev, [slug]: (prev[slug] || 0) + 1 }));

    try {
      const res = await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scope,
          targetId: slug,
          mode: 'single-choice',
        }),
      });
      const data = await res.json().catch(() => null);
      if ((res.ok || res.status === 409) && data) {
        if (data.counts && typeof data.counts === 'object') {
          setServerCounts(data.counts);
        }
        if (Array.isArray(data.myVotes) && data.myVotes.length > 0) {
          setVotedSlug(String(data.myVotes[0]));
        }
      } else {
        setVotedSlug(null);
        setServerCounts((prev) => ({
          ...prev,
          [slug]: Math.max(0, (prev[slug] || 1) - 1),
        }));
      }
    } catch {
      setVotedSlug(null);
      setServerCounts((prev) => ({
        ...prev,
        [slug]: Math.max(0, (prev[slug] || 1) - 1),
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-lg border border-[#243049] bg-[#0f1626] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2.5">
        <div className="space-y-0.5">
          <div className="text-[14.5px] font-extrabold text-white">{title}</div>
          <p className="text-[12.5px] text-[#c8d4e6]">{subtitle} · 1 vote per IP address</p>
        </div>
        {votedSlug && (
          <span className="rounded bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-1 text-[12.5px] font-bold text-emerald-300">
            ✓ Vote Recorded (1 per IP)
          </span>
        )}
      </div>

      <div className="space-y-2">
        {options.map((opt) => {
          const isSelected = votedSlug === opt.slug;
          return (
            <div
              key={opt.slug}
              className={`flex items-center gap-2.5 sm:gap-3 rounded-lg border p-2.5 transition-colors ${
                isSelected
                  ? 'border-[#3b82f6] bg-[#17223b]'
                  : 'border-[#1e293b] bg-[#131b2e]'
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded font-black text-[12.5px] ${
                  opt.rank === 1
                    ? 'bg-[#eab308] text-black'
                    : opt.rank === 2
                    ? 'bg-[#94a3b8] text-black'
                    : opt.rank === 3
                    ? 'bg-[#b45309] text-white'
                    : 'bg-[#1e293b] text-[#c8d4e6]'
                }`}
              >
                {opt.rank}
              </span>
              <Link prefetch={false} href={`/starsavior/characters/${opt.slug}`} className="h-10 w-10 shrink-0 rounded overflow-hidden border border-[#334155] bg-[#090d16]">
                <img src={opt.imageUrl} alt={opt.name} className="h-full w-full object-cover" loading="lazy" decoding="async" />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 text-[13.5px] font-bold">
                  <Link prefetch={false} href={`/starsavior/characters/${opt.slug}`} className="text-white hover:text-[#60a5fa] leading-tight break-words">
                    {opt.name}
                  </Link>
                  <span className="text-[12.5px] text-[#93c5fd] font-mono shrink-0">
                    {opt.votes} votes ({opt.percent}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full rounded-full bg-[#090d16] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#38bdf8]"
                    style={{ width: `${Math.min(100, Math.max(6, opt.percent * 4.5))}%` }}
                  />
                </div>
              </div>
              <button
                type="button"
                disabled={Boolean(votedSlug) || isSubmitting}
                onClick={() => handleVote(opt.slug)}
                className={`shrink-0 min-h-[34px] rounded px-3 py-1.5 text-[12.5px] font-extrabold transition-colors ${
                  isSelected
                    ? 'bg-[#2563eb] text-white'
                    : votedSlug
                    ? 'bg-[#1e293b] text-[#a8b8d0] cursor-default'
                    : 'bg-[#1e293b] hover:bg-[#2563eb] text-[#93c5fd] hover:text-white border border-[#334155]'
                }`}
              >
                {isSelected ? '✓ Voted' : 'Vote'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
