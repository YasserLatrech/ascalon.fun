import { buildFullSitemapResponse } from '@/di/sitemap-response';

export const dynamic = 'force-static';
export const revalidate = 3600;

/** Fresh clean alias XML sitemap endpoint for Search Console re-submission without stale queue backoff. */
export async function GET(): Promise<Response> {
  return buildFullSitemapResponse();
}
