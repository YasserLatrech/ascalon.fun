import {
  ANANTA_CHARACTERS,
  AZUR_PROMILIA_CHARACTERS,
  ENDFIELD_OPERATORS,
  getAllStarSaviorGuides,
  getStarSaviorWikiData,
  NTE_CHARACTERS,
  SILVER_PALACE_CHARACTERS,
  STELLA_SORA_CHARACTERS,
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
