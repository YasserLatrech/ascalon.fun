import { SITE_LASTMOD_ISO, SITE_URL } from './seo.service';

export interface SitemapUrlEntry {
  readonly loc: string;
  readonly lastmod: string;
}

export interface RssFeedItem {
  readonly title: string;
  readonly link: string;
  readonly description: string;
  readonly category: string;
  readonly pubDateIso?: string;
}

const CORE_SITEMAP_PATHS: readonly string[] = [
  '/',
  '/starsavior',
  '/starsavior/tier-list',
  '/starsavior/reroll',
  '/starsavior/characters',
  '/starsavior/arcana',
  '/starsavior/guides',
  '/silver-palace',
  '/silver-palace/tier-list',
  '/silver-palace/characters',
  '/silver-palace/weapons-gear',
  '/silver-palace/teams',
  '/silver-palace/guides',
  '/silver-palace/gacha-reroll',
  '/silver-palace/combat-guide',
  '/silver-palace/codes',
  '/ananta',
  '/ananta/characters',
  '/ananta/weapons-gear',
  '/ananta/teams',
  '/ananta/guides',
  '/ananta/gameplay',
  '/ananta/pc-specs',
  '/ananta/codes',
  '/azur-promilia',
  '/azur-promilia/tier-list',
  '/azur-promilia/characters',
  '/azur-promilia/reroll',
  '/azur-promilia/teams',
  '/azur-promilia/selectors',
  '/azur-promilia/anima-kibo',
  '/azur-promilia/guides',
  '/azur-promilia/gacha-kibo',
  '/azur-promilia/codes',
  '/arknights-endfield',
  '/arknights-endfield/tier-list',
  '/arknights-endfield/operators',
  '/arknights-endfield/reroll',
  '/arknights-endfield/teams',
  '/arknights-endfield/weapons-gear',
  '/arknights-endfield/guides',
  '/arknights-endfield/codes',
  '/arknights-endfield/aic-factory',
  '/nte',
  '/nte/tier-list',
  '/nte/characters',
  '/nte/reroll',
  '/nte/teams',
  '/nte/weapons-gear',
  '/nte/guides',
  '/nte/codes',
  '/stella-sora',
  '/stella-sora/tier-list',
  '/stella-sora/characters',
  '/stella-sora/reroll',
  '/stella-sora/teams',
  '/stella-sora/discs',
  '/stella-sora/guides',
  '/stella-sora/codes',
  '/blue-archive',
  '/blue-archive/tier-list',
  '/blue-archive/characters',
  '/blue-archive/reroll',
  '/blue-archive/teams',
  '/blue-archive/codes',
  '/wizardry-daphne',
  '/wizardry-daphne/tier-list',
  '/wizardry-daphne/characters',
  '/wizardry-daphne/reroll',
  '/wizardry-daphne/teams',
  '/wizardry-daphne/codes',
  '/g-generation-eternal',
  '/g-generation-eternal/tier-list',
  '/g-generation-eternal/characters',
  '/g-generation-eternal/reroll',
  '/g-generation-eternal/teams',
  '/g-generation-eternal/codes',
  '/fate-grand-order',
  '/fate-grand-order/tier-list',
  '/fate-grand-order/characters',
  '/fate-grand-order/reroll',
  '/fate-grand-order/teams',
  '/fate-grand-order/codes',
  '/arknights',
  '/arknights/tier-list',
  '/arknights/characters',
  '/arknights/reroll',
  '/arknights/teams',
  '/arknights/codes',
  '/slime-isekai-memories',
  '/slime-isekai-memories/tier-list',
  '/slime-isekai-memories/characters',
  '/slime-isekai-memories/reroll',
  '/slime-isekai-memories/teams',
  '/slime-isekai-memories/codes',
  '/puzzle-and-dragons',
  '/puzzle-and-dragons/tier-list',
  '/puzzle-and-dragons/characters',
  '/puzzle-and-dragons/reroll',
  '/puzzle-and-dragons/teams',
  '/puzzle-and-dragons/codes',
  '/pixel-heroes',
  '/pixel-heroes/tier-list',
  '/pixel-heroes/characters',
  '/pixel-heroes/reroll',
  '/pixel-heroes/teams',
  '/pixel-heroes/codes',
  '/bang-dream-on',
  '/bang-dream-on/tier-list',
  '/bang-dream-on/characters',
  '/bang-dream-on/reroll',
  '/bang-dream-on/teams',
  '/bang-dream-on/codes',
];

export const SITEMAP_BUCKET_SLUGS = [
  'core',
  'starsavior',
  'silver-palace',
  'azur-promilia',
  'arknights-endfield',
  'nte',
  'stella-sora',
  'ananta',
  'blue-archive',
  'wizardry-daphne',
  'g-generation-eternal',
  'fate-grand-order',
  'arknights',
  'slime-isekai-memories',
  'puzzle-and-dragons',
  'pixel-heroes',
  'bang-dream-on',
] as const;

export type SitemapBucketSlug = (typeof SITEMAP_BUCKET_SLUGS)[number];

const SITEMAP_BUCKET_SET: ReadonlySet<string> = new Set(SITEMAP_BUCKET_SLUGS);

export function isSitemapBucketSlug(value: string): value is SitemapBucketSlug {
  return SITEMAP_BUCKET_SET.has(value);
}

/** Per-game truthful last-modified dates (YYYY-MM-DD) reflecting actual verified updates. */
export const GAME_LASTMOD_DATES: Readonly<Record<SitemapBucketSlug, string>> = {
  core: '2026-12-22',
  starsavior: '2026-12-22',
  'silver-palace': '2026-12-22',
  'azur-promilia': '2026-12-22',
  'arknights-endfield': '2026-12-22',
  ananta: '2026-12-22',
  'g-generation-eternal': '2026-12-22',
  'wizardry-daphne': '2026-12-22',
  'fate-grand-order': '2026-12-22',
  'puzzle-and-dragons': '2026-12-22',
  'pixel-heroes': '2026-12-22',
  'bang-dream-on': '2026-12-22',
  arknights: '2026-12-21',
  'blue-archive': '2026-12-19',
  'slime-isekai-memories': '2026-12-18',
  nte: '2026-12-16',
  'stella-sora': '2026-12-16',
};

/** High-priority hub, tier-list, reroll, and code URLs for the top 7 English games. */
export const PRIORITY_HUB_PATHS: readonly string[] = [
  '/',
  '/starsavior',
  '/starsavior/tier-list',
  '/starsavior/reroll',
  '/starsavior/characters',
  '/starsavior/arcana',
  '/starsavior/guides',
  '/silver-palace',
  '/silver-palace/tier-list',
  '/silver-palace/characters',
  '/silver-palace/gacha-reroll',
  '/silver-palace/codes',
  '/azur-promilia',
  '/azur-promilia/tier-list',
  '/azur-promilia/characters',
  '/azur-promilia/reroll',
  '/azur-promilia/codes',
  '/arknights-endfield',
  '/arknights-endfield/tier-list',
  '/arknights-endfield/operators',
  '/arknights-endfield/reroll',
  '/arknights-endfield/codes',
  '/nte',
  '/nte/tier-list',
  '/nte/characters',
  '/nte/reroll',
  '/nte/codes',
  '/stella-sora',
  '/stella-sora/tier-list',
  '/stella-sora/characters',
  '/stella-sora/reroll',
  '/stella-sora/codes',
  '/ananta',
  '/ananta/characters',
  '/ananta/guides',
  '/ananta/codes',
];

function extractRoutePath(urlOrPath: string): string {
  const trimmed = urlOrPath.trim();
  if (!trimmed || trimmed === '/') return '/';
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      return new URL(trimmed).pathname || '/';
    } catch {
      return '/';
    }
  }
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

/** Resolves a route path or absolute URL into its exact game sitemap bucket (no prefix collisions). */
export function resolveSitemapBucketForPath(urlOrPath: string): SitemapBucketSlug {
  const pathname = extractRoutePath(urlOrPath);
  if (pathname === '/') return 'core';
  const firstSegment = pathname.split('/')[1] ?? '';
  if (firstSegment !== 'core' && isSitemapBucketSlug(firstSegment)) {
    return firstSegment;
  }
  return 'core';
}

/** Resolves the truthful YYYY-MM-DD lastmod for a route, honoring explicit custom overrides. */
export function resolveLastmodForPath(
  routePath: string,
  fallbackLastmod: string = SITE_LASTMOD_ISO.slice(0, 10)
): string {
  const defaultGlobalLastmod = SITE_LASTMOD_ISO.slice(0, 10);
  if (fallbackLastmod && fallbackLastmod !== defaultGlobalLastmod) {
    return fallbackLastmod;
  }
  const bucket = resolveSitemapBucketForPath(routePath);
  return GAME_LASTMOD_DATES[bucket] ?? fallbackLastmod;
}

/** Escapes XML-reserved characters inside sitemap text nodes. */
export function escapeSitemapXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

/** Builds deduplicated canonical URL entries for core hubs, characters, and indexable guides. */
export function buildStarSaviorSitemapEntries(
  characterSlugs: readonly string[],
  indexableGuideSlugs: readonly string[],
  lastmodDate: string = SITE_LASTMOD_ISO.slice(0, 10),
  extraGameSlugs?: {
    readonly nteSlugs?: readonly string[];
    readonly stellaSoraSlugs?: readonly string[];
    readonly endfieldSlugs?: readonly string[];
    readonly azurPromiliaSlugs?: readonly string[];
    readonly silverPalaceSlugs?: readonly string[];
    readonly anantaSlugs?: readonly string[];
    readonly guideArticlePaths?: readonly string[];
    readonly extraWikiUnitPaths?: readonly string[];
  }
): SitemapUrlEntry[] {
  const seen = new Set<string>();
  const entries: SitemapUrlEntry[] = [];

  const pushPath = (routePath: string): void => {
    const loc = `${SITE_URL}${routePath}`;
    if (seen.has(loc)) return;
    seen.add(loc);
    entries.push({ loc, lastmod: resolveLastmodForPath(routePath, lastmodDate) });
  };

  for (const corePath of CORE_SITEMAP_PATHS) {
    pushPath(corePath);
  }
  for (const slug of characterSlugs) {
    pushPath(`/starsavior/characters/${slug}`);
  }
  for (const slug of indexableGuideSlugs) {
    pushPath(`/starsavior/guides/${slug}`);
  }
  for (const slug of extraGameSlugs?.nteSlugs ?? []) {
    pushPath(`/nte/characters/${slug}`);
  }
  for (const slug of extraGameSlugs?.stellaSoraSlugs ?? []) {
    pushPath(`/stella-sora/characters/${slug}`);
  }
  for (const slug of extraGameSlugs?.endfieldSlugs ?? []) {
    pushPath(`/arknights-endfield/operators/${slug}`);
  }
  for (const slug of extraGameSlugs?.azurPromiliaSlugs ?? []) {
    pushPath(`/azur-promilia/characters/${slug}`);
  }
  for (const slug of extraGameSlugs?.silverPalaceSlugs ?? []) {
    pushPath(`/silver-palace/characters/${slug}`);
  }
  for (const slug of extraGameSlugs?.anantaSlugs ?? []) {
    pushPath(`/ananta/characters/${slug}`);
  }
  for (const articlePath of extraGameSlugs?.guideArticlePaths ?? []) {
    pushPath(articlePath);
  }
  for (const unitPath of extraGameSlugs?.extraWikiUnitPaths ?? []) {
    pushPath(unitPath);
  }

  return entries;
}

/** Partitions sitemap entries into ordered per-game buckets with zero duplicates or losses. */
export function groupSitemapEntriesByBucket(
  entries: readonly SitemapUrlEntry[]
): Record<SitemapBucketSlug, SitemapUrlEntry[]> {
  const grouped = {} as Record<SitemapBucketSlug, SitemapUrlEntry[]>;
  for (const slug of SITEMAP_BUCKET_SLUGS) {
    grouped[slug] = [];
  }

  const seenPerBucket = new Set<string>();
  for (const entry of entries) {
    const bucket = resolveSitemapBucketForPath(entry.loc);
    const dedupeKey = `${bucket}:${entry.loc}`;
    if (seenPerBucket.has(dedupeKey)) continue;
    seenPerBucket.add(dedupeKey);
    grouped[bucket].push(entry);
  }

  return grouped;
}

/** Builds ordered <sitemapindex> entries pointing to /sitemaps/<slug>.xml for non-empty buckets. */
export function buildSitemapIndexEntries(
  buckets: Record<SitemapBucketSlug, readonly SitemapUrlEntry[]>
): SitemapUrlEntry[] {
  const indexEntries: SitemapUrlEntry[] = [];
  for (const slug of SITEMAP_BUCKET_SLUGS) {
    const items = buckets[slug];
    if (!items || items.length === 0) continue;
    let maxLastmod = GAME_LASTMOD_DATES[slug];
    for (const item of items) {
      if (item.lastmod && (!maxLastmod || item.lastmod > maxLastmod)) {
        maxLastmod = item.lastmod;
      }
    }
    indexEntries.push({
      loc: `${SITE_URL}/sitemaps/${slug}.xml`,
      lastmod: maxLastmod,
    });
  }
  return indexEntries;
}

/** Renders standard Sitemaps 0.9 UTF-8 XML without noisy RSC or proprietary extensions. */
export function renderSitemapXml(entries: readonly SitemapUrlEntry[]): string {
  const rows = entries.map(
    (entry) =>
      `  <url>\n    <loc>${escapeSitemapXml(entry.loc)}</loc>\n    <lastmod>${escapeSitemapXml(entry.lastmod)}</lastmod>\n  </url>`
  );

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>\n`;
}

/** Renders an RFC-compliant Sitemaps 0.9 XML sitemapindex referencing child XML sitemaps. */
export function renderSitemapIndexXml(sitemaps: readonly SitemapUrlEntry[]): string {
  const rows = sitemaps.map(
    (entry) =>
      `  <sitemap>\n    <loc>${escapeSitemapXml(entry.loc)}</loc>\n    <lastmod>${escapeSitemapXml(entry.lastmod)}</lastmod>\n  </sitemap>`
  );

  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</sitemapindex>\n`;
}

/** Renders a valid RSS 2.0 UTF-8 feed for Google FeedFetcher, Bing, Discover & AI crawlers. */
export function renderRssFeedXml(
  items: readonly RssFeedItem[],
  lastBuildDateIso: string = SITE_LASTMOD_ISO
): string {
  const buildDateRfc822 = new Date(lastBuildDateIso).toUTCString();
  const rows = items.map((item) => {
    const itemDate = new Date(item.pubDateIso || lastBuildDateIso).toUTCString();
    return [
      '    <item>',
      `      <title>${escapeSitemapXml(item.title)}</title>`,
      `      <link>${escapeSitemapXml(item.link)}</link>`,
      `      <guid isPermaLink="true">${escapeSitemapXml(item.link)}</guid>`,
      `      <description>${escapeSitemapXml(item.description)}</description>`,
      `      <category>${escapeSitemapXml(item.category)}</category>`,
      `      <pubDate>${itemDate}</pubDate>`,
      '    </item>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>Ascalon.fun — Gacha Strategy Wikis, Tier Lists &amp; Meta Updates</title>',
    `    <link>${SITE_URL}/</link>`,
    `    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />`,
    '    <description>English gacha strategy wikis covering tier lists, active promo codes, reroll guides, character builds, and meta teams across 16 live English-server games.</description>',
    '    <language>en-us</language>',
    `    <lastBuildDate>${buildDateRfc822}</lastBuildDate>`,
    ...rows,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}
