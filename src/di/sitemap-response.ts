import {
  ANANTA_CHARACTERS,
  AZUR_PROMILIA_CHARACTERS,
  AZUR_PROMILIA_GUIDE_ARTICLES,
  ENDFIELD_GUIDE_ARTICLES,
  ENDFIELD_OPERATORS,
  getAllStarSaviorGuides,
  getStarSaviorWikiData,
  NTE_CHARACTERS,
  NTE_GUIDE_ARTICLES,
  SILVER_PALACE_CHARACTERS,
  SILVER_PALACE_GUIDE_ARTICLES,
  STANDARD_GACHA_WIKIS,
  STELLA_SORA_CHARACTERS,
  STELLA_SORA_GUIDE_ARTICLES,
} from './container';
import { getIndexableStarSaviorGuides, SITE_LASTMOD_ISO } from '../application/seo.service';
import {
  GAME_LASTMOD_DATES,
  buildSitemapIndexEntries,
  buildStarSaviorSitemapEntries,
  groupSitemapEntriesByBucket,
  renderSitemapIndexXml,
  renderSitemapXml,
  type SitemapBucketSlug,
  type SitemapUrlEntry,
} from '../application/sitemap.service';

/** Builds all canonical indexable sitemap URL entries from live repositories. */
export async function getAllSitemapEntries(): Promise<SitemapUrlEntry[]> {
  const dataset = await getStarSaviorWikiData();
  const indexableGuides = getIndexableStarSaviorGuides(getAllStarSaviorGuides());
  return buildStarSaviorSitemapEntries(
    dataset.characters.map((character) => character.slug),
    indexableGuides.map((guide) => guide.slug),
    SITE_LASTMOD_ISO.slice(0, 10),
    {
      nteSlugs: NTE_CHARACTERS.map((c) => c.slug),
      stellaSoraSlugs: STELLA_SORA_CHARACTERS.map((c) => c.slug),
      endfieldSlugs: ENDFIELD_OPERATORS.map((o) => o.slug),
      azurPromiliaSlugs: AZUR_PROMILIA_CHARACTERS.map((c) => c.slug),
      silverPalaceSlugs: SILVER_PALACE_CHARACTERS.map((c) => c.slug),
      anantaSlugs: ANANTA_CHARACTERS.map((c) => c.slug),
      guideArticlePaths: [
        ...SILVER_PALACE_GUIDE_ARTICLES.map((a) => `/silver-palace/guides/${a.slug}`),
        ...NTE_GUIDE_ARTICLES.map((a) => `/nte/guides/${a.slug}`),
        ...STELLA_SORA_GUIDE_ARTICLES.map((a) => `/stella-sora/guides/${a.slug}`),
        ...ENDFIELD_GUIDE_ARTICLES.map((a) => `/arknights-endfield/guides/${a.slug}`),
        ...AZUR_PROMILIA_GUIDE_ARTICLES.map((a) => `/azur-promilia/guides/${a.slug}`),
      ],
      extraWikiUnitPaths: STANDARD_GACHA_WIKIS.flatMap((wiki) =>
        wiki.units.map((u) => `/${wiki.game.slug}/characters/${u.slug}`)
      ),
    }
  );
}

/** Builds the canonical UTF-8 XML sitemap HTTP response for /sitemap.xml. */
export async function buildFullSitemapResponse(): Promise<Response> {
  const entries = await getAllSitemapEntries();
  const xml = renderSitemapXml(entries);

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Last-Modified': new Date(SITE_LASTMOD_ISO).toUTCString(),
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

/** Returns canonical indexable sitemap URL entries belonging to a single game bucket. */
export async function getSitemapEntriesByBucket(
  slug: SitemapBucketSlug
): Promise<SitemapUrlEntry[]> {
  const allEntries = await getAllSitemapEntries();
  const buckets = groupSitemapEntriesByBucket(allEntries);
  return buckets[slug] ?? [];
}

/** Builds a clean UTF-8 XML sitemap HTTP response for /sitemaps/<slug>.xml. */
export async function buildBucketSitemapResponse(
  slug: SitemapBucketSlug
): Promise<Response> {
  const entries = await getSitemapEntriesByBucket(slug);
  const xml = renderSitemapXml(entries);
  const bucketLastmod =
    entries.reduce((latest, item) => (item.lastmod > latest ? item.lastmod : latest), GAME_LASTMOD_DATES[slug]) ||
    SITE_LASTMOD_ISO.slice(0, 10);

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Last-Modified': new Date(`${bucketLastmod}T00:00:00.000Z`).toUTCString(),
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

/** Builds a standards-compliant <sitemapindex> XML response referencing all per-game /sitemaps/<slug>.xml files. */
export async function buildSitemapIndexResponse(): Promise<Response> {
  const allEntries = await getAllSitemapEntries();
  const buckets = groupSitemapEntriesByBucket(allEntries);
  const indexEntries = buildSitemapIndexEntries(buckets);
  const xml = renderSitemapIndexXml(indexEntries);

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Last-Modified': new Date(SITE_LASTMOD_ISO).toUTCString(),
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
