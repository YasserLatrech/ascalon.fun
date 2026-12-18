export interface ParsedSearchTelemetry {
  readonly term: string;
  readonly missing: boolean;
}

export interface LiveWikiCatalogEntry {
  readonly title: string;
  readonly href: string;
}

export interface GameDemandEntry {
  readonly gameSlug: string;
  readonly title: string;
  readonly href: string;
  readonly pageviews: number;
  readonly sharePercent: number;
}

const MAX_SEARCH_SLUG_LEN = 60;

/** Converts a typed OmniSearch query into a query-string-free /search/... analytics route. */
export function buildSearchAnalyticsPath(
  query: string,
  resultCount: number
): string | null {
  const cleaned = query
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, MAX_SEARCH_SLUG_LEN)
    .replace(/-+$/g, '');

  if (cleaned.length < 2) {
    return null;
  }

  return resultCount === 0 ? `/search/missing/${cleaned}` : `/search/${cleaned}`;
}

/** Parses stored /search/... or /search/missing/... route entries back into readable terms. */
export function parseSearchAnalyticsPath(path: string): ParsedSearchTelemetry | null {
  if (path.startsWith('/search/missing/')) {
    const slug = path.slice('/search/missing/'.length).trim();
    if (!slug) return null;
    return { term: slug.replace(/-/g, ' '), missing: true };
  }
  if (path.startsWith('/search/')) {
    const slug = path.slice('/search/'.length).trim();
    if (!slug) return null;
    return { term: slug.replace(/-/g, ' '), missing: false };
  }
  return null;
}

/** Extracts top-level game hub slug from a route path ('' for '/', 'starsavior' for '/starsavior/tier-list'). */
export function extractGameSlugFromPath(path: string): string {
  const trimmed = path.replace(/^\/+/, '');
  if (!trimmed) return '';
  return trimmed.split('/')[0] ?? '';
}

/** Maps raw Neon/memory route-prefix counts onto every live English game wiki sorted by reader demand. */
export function buildGameDemandLeaderboard(
  breakdown: ReadonlyArray<{ gameSlug: string; pageviews: number }>,
  liveGames: ReadonlyArray<LiveWikiCatalogEntry>
): GameDemandEntry[] {
  const countsBySlug = new Map<string, number>();
  for (const row of breakdown) {
    countsBySlug.set(row.gameSlug, (countsBySlug.get(row.gameSlug) ?? 0) + row.pageviews);
  }

  const rows: Array<{ gameSlug: string; title: string; href: string; pageviews: number }> = [
    {
      gameSlug: '',
      title: 'Ascalon.fun Portal Home',
      href: '/',
      pageviews: countsBySlug.get('') ?? 0,
    },
  ];

  const seenSlugs = new Set<string>(['']);
  for (const game of liveGames) {
    const slug = extractGameSlugFromPath(game.href);
    if (!slug || seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);
    rows.push({
      gameSlug: slug,
      title: game.title,
      href: game.href,
      pageviews: countsBySlug.get(slug) ?? 0,
    });
  }

  const totalViews = Math.max(
    1,
    rows.reduce((sum, item) => sum + item.pageviews, 0)
  );

  return rows
    .sort((a, b) => b.pageviews - a.pageviews || a.title.localeCompare(b.title))
    .map((item) => ({
      ...item,
      sharePercent: Number(((item.pageviews / totalViews) * 100).toFixed(1)),
    }));
}
