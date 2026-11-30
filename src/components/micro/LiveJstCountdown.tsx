'use client';

import React, { useEffect, useState } from 'react';
import {
  computeCountdownParts,
  computeElapsedParts,
  formatJstWallClock,
  parseReleasedLaunchIso,
  parseUpcomingReleaseIso,
  type DurationParts,
} from '@/domain/jst-time';

export {
  computeCountdownParts,
  computeElapsedParts,
  formatJstWallClock,
  parseReleasedLaunchIso,
  parseUpcomingReleaseIso,
  type DurationParts,
};

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

interface LiveJstCountdownProps {
  /** ISO-8601 timestamp with timezone, e.g. "2026-11-13T03:59:59+09:00" */
  targetIso?: string;
  /** ISO-8601 start timestamp for ongoing open-ended campaigns, e.g. "2026-11-05T12:00:00+09:00" */
  startIso?: string;
  /** Prefix label before ticking clock, e.g. "Ends in" or "Launches in" */
  prefix?: string;
  /** Compact mode hides seconds on tight mobile badges if desired */
  compact?: boolean;
  className?: string;
}

const fastListeners = new Set<(ms: number) => void>();
const compactListeners = new Set<(ms: number) => void>();
let fastIntervalId: number | null = null;
let compactIntervalId: number | null = null;

function subscribeSharedClock(compact: boolean, cb: (ms: number) => void): () => void {
  const bucket = compact ? compactListeners : fastListeners;
  bucket.add(cb);
  cb(Date.now());

  if (compact && compactIntervalId === null) {
    compactIntervalId = window.setInterval(() => {
      const now = Date.now();
      for (const listener of compactListeners) listener(now);
    }, 30_000);
  } else if (!compact && fastIntervalId === null) {
    fastIntervalId = window.setInterval(() => {
      const now = Date.now();
      for (const listener of fastListeners) listener(now);
    }, 1000);
  }

  return () => {
    bucket.delete(cb);
    if (compact && compactListeners.size === 0 && compactIntervalId !== null) {
      window.clearInterval(compactIntervalId);
      compactIntervalId = null;
    } else if (!compact && fastListeners.size === 0 && fastIntervalId !== null) {
      window.clearInterval(fastIntervalId);
      fastIntervalId = null;
    }
  };
}

export function LiveJstCountdown({
  targetIso,
  startIso,
  prefix = 'Ends in',
  compact = false,
  className = '',
}: LiveJstCountdownProps) {
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    return subscribeSharedClock(compact, setNowMs);
  }, [compact]);

  // Hydration-safe placeholder before client clock mounts
  if (nowMs === null) {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded border border-[#334155] bg-[#0b1120] px-2 py-0.5 font-mono text-[12px] font-bold text-[#c8d4e6] ${className}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#60a5fa]" />
        <span>Syncing JST…</span>
      </span>
    );
  }

  if (targetIso) {
    const targetMs = Date.parse(targetIso);
    const parts = computeCountdownParts(targetMs, nowMs);

    if (parts.expired) {
      return (
        <span
          className={`inline-flex items-center gap-1 rounded border border-slate-600/50 bg-slate-800/70 px-2 py-0.5 font-mono text-[12px] font-extrabold text-[#c8d4e6] ${className}`}
        >
          <span>Ended</span>
        </span>
      );
    }

    const isUrgent = parts.days < 2;
    const toneClasses = isUrgent
      ? 'border-rose-500/45 bg-rose-950/55 text-rose-200'
      : 'border-[#3b82f6]/45 bg-[#112240] text-[#93c5fd]';
    const dotColor = isUrgent ? 'bg-rose-400 animate-pulse' : 'bg-[#60a5fa] animate-pulse';

    const timeText = compact
      ? `${parts.days}d ${pad2(parts.hours)}h ${pad2(parts.minutes)}m`
      : `${parts.days}d ${pad2(parts.hours)}h ${pad2(parts.minutes)}m ${pad2(parts.seconds)}s`;

    return (
      <span
        title={`Server Reset / Deadline: ${targetIso}`}
        className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-[12px] font-extrabold tabular-nums ${toneClasses} ${className}`}
      >
        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`} />
        <span>
          {prefix ? `${prefix} ` : ''}
          {timeText}
        </span>
      </span>
    );
  }

  if (startIso) {
    const startMs = Date.parse(startIso);
    if (!Number.isFinite(startMs)) return null;
    if (nowMs < startMs) {
      const parts = computeCountdownParts(startMs, nowMs);
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded border border-amber-500/45 bg-amber-950/50 px-2 py-0.5 font-mono text-[12px] font-extrabold tabular-nums text-amber-200 ${className}`}
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400 animate-pulse" />
          <span>
            Starts in {parts.days}d {pad2(parts.hours)}h {pad2(parts.minutes)}m {pad2(parts.seconds)}s
          </span>
        </span>
      );
    }

    const elapsed = computeElapsedParts(startMs, nowMs);
    return (
      <span
        title={`Campaign / Release Started: ${startIso}`}
        className={`inline-flex items-center gap-1.5 rounded border border-emerald-500/45 bg-emerald-950/45 px-2 py-0.5 font-mono text-[12px] font-extrabold tabular-nums text-emerald-200 ${className}`}
      >
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
        <span>
          LIVE · {elapsed.days}d {pad2(elapsed.hours)}h {pad2(elapsed.minutes)}m {pad2(elapsed.seconds)}s
        </span>
      </span>
    );
  }

  return null;
}

export function LiveJstWallClock({ className = '' }: { className?: string }) {
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    return subscribeSharedClock(false, setNowMs);
  }, []);

  return (
    <span
      title="Official Japan Standard Time (UTC+9) reference clock for all AppMedia release timers"
      className={`inline-flex items-center gap-1.5 rounded-md border border-emerald-500/40 bg-[#0b1324] px-2.5 py-1 font-mono text-[12.5px] font-extrabold tabular-nums text-emerald-300 ${className}`}
    >
      <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
      <span>{nowMs === null ? 'Syncing JST (UTC+9)…' : `${formatJstWallClock(nowMs)} (UTC+9)`}</span>
    </span>
  );
}
