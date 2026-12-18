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
  '/monster-strike',
  '/monster-strike/tier-list',
  '/monster-strike/characters',
  '/monster-strike/reroll',
  '/monster-strike/teams',
  '/monster-strike/codes',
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
  '/shironeko-project',
  '/shironeko-project/tier-list',
  '/shironeko-project/characters',
  '/shironeko-project/reroll',
  '/shironeko-project/teams',
  '/shironeko-project/codes',
  '/inazuma-cross',
  '/inazuma-cross/tier-list',
  '/inazuma-cross/characters',
  '/inazuma-cross/reroll',
  '/inazuma-cross/teams',
  '/inazuma-cross/codes',
  '/shinovi-nexus',
  '/shinovi-nexus/tier-list',
  '/shinovi-nexus/characters',
  '/shinovi-nexus/reroll',
  '/shinovi-nexus/teams',
  '/shinovi-nexus/codes',
  '/kin-gtr',
  '/kin-gtr/tier-list',
  '/kin-gtr/characters',
  '/kin-gtr/reroll',
  '/kin-gtr/teams',
  '/kin-gtr/codes',
  '/bang-dream-on',
  '/bang-dream-on/tier-list',
  '/bang-dream-on/characters',
  '/bang-dream-on/reroll',
  '/bang-dream-on/teams',
  '/bang-dream-on/codes',
];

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
    entries.push({ loc, lastmod: lastmodDate });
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

/** Renders standard Sitemaps 0.9 UTF-8 XML without noisy RSC or proprietary extensions. */
export function renderSitemapXml(entries: readonly SitemapUrlEntry[]): string {
  const rows = entries.map(
    (entry) =>
      `  <url>\n    <loc>${escapeSitemapXml(entry.loc)}</loc>\n    <lastmod>${escapeSitemapXml(entry.lastmod)}</lastmod>\n  </url>`
  );

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>\n`;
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
    '    <description>English gacha strategy wikis covering tier lists, active promo codes, reroll guides, character builds, and meta teams across 21 live games.</description>',
    '    <language>en-us</language>',
    `    <lastBuildDate>${buildDateRfc822}</lastBuildDate>`,
    ...rows,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}
