import { buildSitemapIndexResponse } from '@/di/sitemap-response';

export const dynamic = 'force-static';
export const revalidate = 3600;

/** Serves Sitemaps 0.9 <sitemapindex> pointing cleanly to /sitemap.xml. */
export async function GET(): Promise<Response> {
  return buildSitemapIndexResponse();
}
