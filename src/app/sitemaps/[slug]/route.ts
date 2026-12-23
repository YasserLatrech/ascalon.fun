import { buildBucketSitemapResponse } from '@/di/sitemap-response';
import {
  SITEMAP_BUCKET_SLUGS,
  isSitemapBucketSlug,
} from '@/application/sitemap.service';

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: string }> {
  return SITEMAP_BUCKET_SLUGS.map((slug) => ({ slug: `${slug}.xml` }));
}

/** Serves clean per-game UTF-8 XML sitemaps at /sitemaps/<slug>.xml. */
export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
): Promise<Response> {
  const { slug: rawSlug } = await context.params;
  if (!rawSlug || !rawSlug.endsWith('.xml')) {
    return new Response('Not Found', { status: 404 });
  }

  const bucketSlug = rawSlug.slice(0, -4);
  if (!isSitemapBucketSlug(bucketSlug)) {
    return new Response('Not Found', { status: 404 });
  }

  return buildBucketSitemapResponse(bucketSlug);
}
