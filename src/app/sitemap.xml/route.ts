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
} from '@/di/container';
import { getIndexableStarSaviorGuides, SITE_LASTMOD_ISO } from '@/application/seo.service';
import { buildStarSaviorSitemapEntries, renderSitemapXml } from '@/application/sitemap.service';

export const dynamic = 'force-static';
export const revalidate = 3600;

/** Serves clean UTF-8 XML sitemap without Next.js App Router RSC Vary headers. */
export async function GET(): Promise<Response> {
  const dataset = await getStarSaviorWikiData();
  const indexableGuides = getIndexableStarSaviorGuides(getAllStarSaviorGuides());
  const entries = buildStarSaviorSitemapEntries(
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
  const xml = renderSitemapXml(entries);
  const byteLength = Buffer.byteLength(xml, 'utf8');

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Content-Length': String(byteLength),
      'Cache-Control': 'public, max-age=60, s-maxage=3600, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
