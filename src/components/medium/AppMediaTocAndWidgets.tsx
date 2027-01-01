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
    key: 'sera-banner',
    tabLabel: 'Sera & Cafe Strega (Dec 31)',
    title: 'LIVE NOW (Dec 31 – Jan 15 JST): Sera (SS Defender) & "Aah... My Mistake?"!',
    badge: 'LIVE · NEW SS',
    description:
      'Cafe Strega update is live! New non-limited Star Defender Sera (Mental Damage, #2 HP at 25,109) delivers frequent party Barriers, AoE ATK Down, DEF Up, and 75% AoE Taunt with +200% counter burst scaling (Pull 1 copy, LB0 ready!). Her A-Tier Health Arcana "Aah... My Mistake?" is skippable since Besta shares Indomitable Will. Event "The Strega: La Vista Occulta" runs through Jan 22, 04:00 JST!',
    links: [
      { label: 'Sera Full Build, Skills & Evaluation (SS)', href: '/starsavior/characters/sera' },
      { label: '"Aah... My Mistake?" SSR Arcana Card', href: '/starsavior/arcana#arcana-80690539' },
    ],
  },
  {
    key: 'coupons',
    tabLabel: 'Active Code (Jan 13)',
    title: 'Active Code Verified: 26THXCAPTAIN1ST Live Until Jan 13!',
    badge: 'ACTIVE CODE',
    description:
      'Active: 26THXCAPTAIN1ST (1,120 Starlight Gems + 300 1st Anniversary Special Coins, valid until Jan 13, 2027 14:59 UTC / 04:00 JST window) — redeem via Account Settings → Coupon Entry.',
    links: [
      { label: 'Active Coupon Code & Redeem Guide', href: '/starsavior/guides/promo-codes' },
      { label: '10-Min Fast Reroll Guide & Tier List', href: '/starsavior/reroll' },
    ],
  },
  {
    key: 'roberta-rerun',
    tabLabel: 'Roberta Rerun (Until Jan 6)',
    title: 'Live Rerun: Roberta (Star Striker) & Responsibility Atop a Pile of Paperwork!',
    badge: 'LIVE · RERUN',
    description:
      'Roberta’s SSR Rerun banner is active Dec 24, 2026 – Jan 6, 2027 alongside her signature SSR Arcana "Responsibility Atop a Pile of Paperwork". Counter-heavy Star Striker useful in both PvE and Gauntlet (PvP).',
    links: [
      { label: 'Roberta Full Build & Counter Guide', href: '/starsavior/characters/roberta' },
      { label: 'Active Gacha Priority (Pull or Save?)', href: '/starsavior/guides/which-gacha-to-pull' },
    ],
  },
  {
    key: 'dress-carnelia',
    tabLabel: 'Dress Carnelia (Ended Jan 1)',
    title: 'Ended Jan 1: Carnelia: Nightfall’s Eve & Dance at Dawn!',
    badge: 'ENDED · SSS',
    description:
      'Non-limited Moon Striker (Mental Damage) banner concluded Jan 1, 2027 04:00 JST alongside her A-Tier Health Arcana "Dance at Dawn". Expected to enter the Standard pool ~Feb 2027.',
    links: [
      { label: 'Carnelia: Nightfall’s Eve Full Build & Skills', href: '/starsavior/characters/dress-carnelia' },
      { label: 'Dance at Dawn SSR Arcana Card', href: '/starsavior/arcana#arcana-80658079' },
    ],
  },
  {
    key: 'hazel-preview',
    tabLabel: 'Hazel Preview (Jan 14)',
    title: 'Upcoming Preview (Jan 14, 2027): Hazel (Star Caster · CV Kanna Nakamura)!',
    badge: 'UPCOMING',
    description:
      'Confirmed Cafe Strega Star Caster arriving Jan 14, 2027 (Wed)! Kit preview highlights a Boost-triggered Ultimate cooldown reset for frequent Ultimate casting plus heavy Bleed application. Save spare pulls after grabbing 1 copy of Sera.',
    links: [
      { label: 'Strongest Character Ranking (62 Saviors)', href: '/starsavior/tier-list' },
      { label: 'Strongest Arcana Ranking (88 Cards)', href: '/starsavior/arcana' },
    ],
  },
  {
    key: 'dress-lacy',
    tabLabel: 'Dress Lacy (Ended Dec 25)',
    title: 'Ended Dec 25: Lacy: Butterfly Dream (SSS Limited — Watch for Rerun)',
    badge: 'ENDED · SSS',
    description:
      'Limited Sun Assassin was buffed on Dec 17 to SSS overall; her extended pickup concluded on Dec 25, 04:00 JST alongside S-Tier Power Arcana "A Dedication to You".',
    links: [
      { label: 'Lacy: Butterfly Dream Full Build & Skills', href: '/starsavior/characters/dress-lacy' },
      { label: 'Strongest Character Ranking', href: '/starsavior/tier-list' },
    ],
  },
  {
    key: 'tier-update',
    tabLabel: 'Tier List (Jan 1 · 62)',
    title: 'Strongest Tier List (Jan 1 Updated) — 62 Saviors & 88 Arcana!',
    badge: 'UPDATED · JAN 1',
    description:
      'Now updated with new SS Star Defender Sera (#2 HP 25,109) and her A-Tier Health Arcana "Aah... My Mistake?", joining the 8 SSS Saviors led by Carnelia: Nightfall’s Eve, Lacy: Butterfly Dream, Witch of Favoritism, Professor M, and Amora.',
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
              className={`shrink-0 whitespace-nowrap rounded-none border px-3 py-1.5 text-[12.5px] font-extrabold transition-colors ${
                isAct
                  ? 'border-[#3b82f6] bg-[#2563eb] text-white shadow-sm'
                  : 'border-[#232e47] bg-[#141c2e] text-[#e8eff8] hover:border-[#3b82f6] hover:text-white'
              }`}
            >
              {tab.tabLabel}
            </button>
          );
        })}
      </div>

      <div className="rounded-none border border-[#232e47] bg-[#0f1626] p-4 space-y-2.5">
        <h3 className="text-[14px] font-extrabold text-white">{current.title}</h3>
        <p className="text-[13.5px] text-[#e8eff8] leading-relaxed">{current.description}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          {current.links.map((lnk) => (
            <Link prefetch={false}
              key={lnk.href + lnk.label}
              href={lnk.href}
              className="flex items-center gap-1.5 rounded-none bg-[#161f33] hover:bg-[#1e293b] border border-[#232e47] px-3 py-2 text-[13.5px] font-bold text-[#60a5fa]"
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
