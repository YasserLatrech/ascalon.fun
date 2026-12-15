'use client';

import { useCallback, useEffect, useState } from 'react';

export interface VoteStoreState {
  counts: Record<string, number>;
  myVoted: Record<string, boolean>;
  pending: Record<string, boolean>;
}

const EMPTY_VOTE_STORE: VoteStoreState = { counts: {}, myVoted: {}, pending: {} };

export function useHomeVotes() {
  const [upcomingVotes, setUpcomingVotes] = useState<VoteStoreState>(EMPTY_VOTE_STORE);
  const [roadmapVotes, setRoadmapVotes] = useState<VoteStoreState>(EMPTY_VOTE_STORE);

  useEffect(() => {
    let cancelled = false;

    const hydrateScope = async (
      scope: 'upcoming-games' | 'wiki-roadmap',
      setter: React.Dispatch<React.SetStateAction<VoteStoreState>>,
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
      hydrateScope('upcoming-games', setUpcomingVotes),
      hydrateScope('wiki-roadmap', setRoadmapVotes),
    ]);

    return () => {
      cancelled = true;
    };
  }, []);

  const castVote = useCallback(
    async (
      scope: 'upcoming-games' | 'wiki-roadmap',
      targetId: string,
      store: VoteStoreState,
      setter: React.Dispatch<React.SetStateAction<VoteStoreState>>,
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
    },
    [],
  );

  const voteUpcoming = useCallback(
    (gameId: string) => {
      void castVote('upcoming-games', gameId, upcomingVotes, setUpcomingVotes);
    },
    [castVote, upcomingVotes],
  );

  const voteRoadmap = useCallback(
    (wikiKey: string) => {
      void castVote('wiki-roadmap', wikiKey, roadmapVotes, setRoadmapVotes);
    },
    [castVote, roadmapVotes],
  );

  return {
    upcomingVotes,
    roadmapVotes,
    voteUpcoming,
    voteRoadmap,
  };
}
