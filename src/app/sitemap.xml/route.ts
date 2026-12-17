import { buildFullSitemapResponse } from '@/di/sitemap-response';

export const dynamic = 'force-static';
export const revalidate = 3600;

/** Serves clean UTF-8 XML sitemap without Next.js App Router RSC Vary headers. */
export async function GET(): Promise<Response> {
  return buildFullSitemapResponse();
}
